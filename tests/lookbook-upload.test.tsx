import { fireEvent, render, screen, waitFor } from '@testing-library/react';
import { afterEach, describe, expect, it, vi } from 'vitest';

const shrunk = new File([new Uint8Array(10)], 'me.jpg', { type: 'image/jpeg' });
const shrinkForUpload = vi.fn(async (_file: File) => shrunk);
vi.mock('../src/lib/upload-photo', () => ({ shrinkForUpload: (file: File) => shrinkForUpload(file) }));

const { Lookbook } = await import('../src/components/Lookbook');

const TOKEN = 'a'.repeat(32);
const CATALOGUE = ['knit', 'shirt', 'coat', 'scarf'].map((id) => ({ id, label: id }));

afterEach(() => {
  vi.unstubAllGlobals();
  shrinkForUpload.mockClear();
});

describe('Lookbook upload', () => {
  it('shrinks the chosen photo once and posts that copy for every look', async () => {
    const posted: FormDataEntryValue[] = [];
    vi.stubGlobal(
      'fetch',
      vi.fn(async (_url: string, init?: RequestInit) => {
        if (init?.method === 'POST') {
          const form = init.body as FormData;
          posted.push(form.get('photo')!);
          const id = String(form.get('look'));
          return new Response(JSON.stringify({ look: { id, label: id, hex: '#112233', src: `/x/${id}` } }));
        }
        return new Response(JSON.stringify({ available: true, catalogue: CATALOGUE, looks: [] }));
      }),
    );

    const { container } = render(<Lookbook token={TOKEN} />);
    fireEvent.click(await screen.findByRole('checkbox'));
    const input = container.querySelector('input[type="file"]') as HTMLInputElement;
    const original = new File([new Uint8Array(5000)], 'IMG_1.jpeg', { type: 'image/jpeg' });
    fireEvent.change(input, { target: { files: [original] } });

    await waitFor(() => expect(posted).toHaveLength(4));
    expect(shrinkForUpload).toHaveBeenCalledTimes(1);
    expect(shrinkForUpload).toHaveBeenCalledWith(original);
    for (const photo of posted) expect((photo as File).name).toBe('me.jpg');
  });
});
