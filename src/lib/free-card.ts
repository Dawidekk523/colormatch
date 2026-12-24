/**
 * The free share card: the season and its six best colors on a phone-shaped
 * 1080×1920 picture, with the site's address at the foot. The full card, with
 * every color and the measurements, stays in the paid report.
 */
import { CARD_FONT, cardFontReady } from './card-font';
import type { Swatch } from './seasons-data';

export const FREE_CARD_SIZE = { width: 1080, height: 1920 };

export interface FreeCardData {
  seasonName: string;
  tagline: string;
  colors: Swatch[];
  accent: string;
  kicker?: string;
  footer?: string;
}

const SURFACE = '#f7f4ef';
const INK = '#15161a';
const SOFT_INK = '#54585f';
const FONT = CARD_FONT;

/** Dark text on a pale chip, white text on a dark one. */
function textOn(hex: string): string {
  const n = parseInt(hex.replace('#', ''), 16);
  const [r, g, b] = [(n >> 16) & 255, (n >> 8) & 255, n & 255];
  return 0.299 * r + 0.587 * g + 0.114 * b > 150 ? INK : '#ffffff';
}

function roundRect(ctx: CanvasRenderingContext2D, x: number, y: number, w: number, h: number, r: number) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.arcTo(x + w, y, x + w, y + h, r);
  ctx.arcTo(x + w, y + h, x, y + h, r);
  ctx.arcTo(x, y + h, x, y, r);
  ctx.arcTo(x, y, x + w, y, r);
  ctx.closePath();
}

export function drawFreeCard(canvas: HTMLCanvasElement, data: FreeCardData): void {
  const { width, height } = FREE_CARD_SIZE;
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext('2d');
  if (!ctx) return;

  ctx.fillStyle = SURFACE;
  ctx.fillRect(0, 0, width, height);

  const margin = 96;
  ctx.textBaseline = 'alphabetic';
  ctx.textAlign = 'left';

  ctx.fillStyle = SOFT_INK;
  ctx.font = `600 40px ${FONT}`;
  ctx.fillText(data.kicker ?? 'MY COLOR SEASON', margin, 200);

  ctx.fillStyle = INK;
  ctx.font = `800 150px ${FONT}`;
  ctx.fillText(data.seasonName, margin, 360);

  ctx.fillStyle = SOFT_INK;
  ctx.font = `500 48px ${FONT}`;
  ctx.fillText(data.tagline, margin, 440);

  // Six chips in a 2×3 grid, each with its name and code printed on it.
  const top = 540;
  const gap = 32;
  const cols = 2;
  const cellW = (width - margin * 2 - gap) / cols;
  const cellH = 300;
  data.colors.slice(0, 6).forEach((swatch, index) => {
    const x = margin + (index % cols) * (cellW + gap);
    const y = top + Math.floor(index / cols) * (cellH + gap);
    ctx.fillStyle = swatch.hex;
    roundRect(ctx, x, y, cellW, cellH, 28);
    ctx.fill();
    ctx.fillStyle = textOn(swatch.hex);
    ctx.font = `700 40px ${FONT}`;
    ctx.fillText(swatch.name, x + 32, y + cellH - 80);
    ctx.font = `500 34px ${FONT}`;
    ctx.fillText(swatch.hex.toUpperCase(), x + 32, y + cellH - 34);
  });

  const footY = height - 150;
  ctx.fillStyle = data.accent;
  ctx.fillRect(margin, footY - 70, width - margin * 2, 4);
  ctx.fillStyle = INK;
  ctx.font = `700 46px ${FONT}`;
  ctx.fillText('getcolormatch.com', margin, footY);
  ctx.fillStyle = SOFT_INK;
  ctx.font = `500 34px ${FONT}`;
  ctx.fillText(data.footer ?? 'Free color analysis from one photo', margin, footY + 56);
}

/** Every letter on the card, so the font loader fetches the subset files it needs. */
export function freeCardText(data: FreeCardData): string {
  return ['A', data.seasonName, data.tagline, data.kicker ?? '', data.footer ?? '', ...data.colors.map((c) => c.name)].join('');
}

export async function downloadFreeCard(data: FreeCardData): Promise<void> {
  await cardFontReady(freeCardText(data));
  const canvas = document.createElement('canvas');
  drawFreeCard(canvas, data);
  const blob = await new Promise<Blob>((resolve, reject) =>
    canvas.toBlob((b) => (b ? resolve(b) : reject(new Error('Could not encode the card'))), 'image/png'),
  );
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = `colormatch-${data.seasonName.toLowerCase()}-colors.png`;
  document.body.appendChild(link);
  link.click();
  link.remove();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}
