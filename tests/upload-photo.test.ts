import { afterEach, describe, expect, it, vi } from 'vitest';
import { shrinkForUpload, UPLOAD_MAX_EDGE, UPLOAD_QUALITY } from '../src/lib/upload-photo';

const photo = (bytes: number, type = 'image/jpeg', name = 'IMG_0001.jpeg') =>
  new File([new Uint8Array(bytes)], name, { type });

function fakeDecode(width: number, height: number) {
  const close = vi.fn();
  const decode = vi.fn(async () => ({ width, height, close }) as unknown as ImageBitmap);
  vi.stubGlobal('createImageBitmap', decode);
  return { decode, close };
}

function fakeCanvas(encodedBytes: number | null) {
  const drawn: { width: number; height: number }[] = [];
  const calls: { type?: string; quality?: number }[] = [];
  vi.spyOn(HTMLCanvasElement.prototype, 'getContext').mockImplementation(function (this: HTMLCanvasElement) {
    // The size is set before the context is asked for.
    const size = { width: this.width, height: this.height };
    return {
      fillRect: () => undefined,
      drawImage: () => drawn.push(size),
    } as unknown as CanvasRenderingContext2D;
  } as never);
  vi.spyOn(HTMLCanvasElement.prototype, 'toBlob').mockImplementation((callback, type, quality) => {
    calls.push({ type, quality: quality as number });
    callback(encodedBytes === null ? null : new Blob([new Uint8Array(encodedBytes)], { type: 'image/jpeg' }));
  });
  return { drawn, calls };
}

afterEach(() => {
  vi.unstubAllGlobals();
  vi.restoreAllMocks();
});

describe('shrinkForUpload', () => {
  it('sends a large phone photo as a 2048 px JPEG, decoded upright', async () => {
    const { decode, close } = fakeDecode(3024, 4032);
    const { drawn, calls } = fakeCanvas(600_000);
    const original = photo(8_000_000);

    const sent = await shrinkForUpload(original);

    expect(decode).toHaveBeenCalledWith(original, { imageOrientation: 'from-image' });
    expect(drawn).toEqual([{ width: 1536, height: UPLOAD_MAX_EDGE }]);
    expect(calls).toEqual([{ type: 'image/jpeg', quality: UPLOAD_QUALITY }]);
    expect(sent).not.toBe(original);
    expect(sent.type).toBe('image/jpeg');
    expect(sent.name).toBe('IMG_0001.jpg');
    expect(sent.size).toBe(600_000);
    expect(close).toHaveBeenCalled();
  });

  it('converts a photo the model would not take, even when it is small', async () => {
    fakeDecode(1200, 1600);
    const { drawn } = fakeCanvas(300_000);
    const sent = await shrinkForUpload(photo(900_000, 'image/heic', 'IMG_0002.HEIC'));
    expect(drawn).toEqual([{ width: 1200, height: 1600 }]);
    expect(sent.type).toBe('image/jpeg');
    expect(sent.name).toBe('IMG_0002.jpg');
  });

  it('leaves a photo that is already small enough untouched', async () => {
    fakeDecode(1600, 1200);
    const { calls } = fakeCanvas(100);
    const original = photo(400_000);
    expect(await shrinkForUpload(original)).toBe(original);
    expect(calls).toEqual([]);
  });

  it('sends the original when the browser cannot decode it', async () => {
    vi.stubGlobal('createImageBitmap', vi.fn(async () => Promise.reject(new Error('decode'))));
    const original = photo(5_000_000, 'image/heic', 'a.heic');
    expect(await shrinkForUpload(original)).toBe(original);
  });

  it('sends the original when encoding fails or would not make it smaller', async () => {
    fakeDecode(4000, 3000);
    fakeCanvas(null);
    const original = photo(3_000_000);
    expect(await shrinkForUpload(original)).toBe(original);

    vi.restoreAllMocks();
    fakeDecode(4000, 3000);
    fakeCanvas(3_500_000);
    expect(await shrinkForUpload(original)).toBe(original);
  });

  it('sends the original where createImageBitmap does not exist', async () => {
    vi.stubGlobal('createImageBitmap', undefined);
    const original = photo(5_000_000);
    expect(await shrinkForUpload(original)).toBe(original);
  });
});
