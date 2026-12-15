/**
 * The PNG cards are drawn with the site's own font. A canvas does not wait for
 * a web font: text drawn before the file arrives comes out in the fallback, so
 * every draw that ends in a download waits for `cardFontReady()` first.
 */
export const CARD_FONT = '"Plus Jakarta Sans", "Jakarta Fallback", Arial, sans-serif';

export async function cardFontReady(): Promise<void> {
  if (typeof document === 'undefined' || !document.fonts) return;
  try {
    // A font face loads only when something asks for it; ask for the weights the
    // cards use (one variable file serves them all), then let any load settle.
    await Promise.all([400, 500, 600, 700, 800].map((w) => document.fonts.load(`${w} 40px "Plus Jakarta Sans"`)));
    await document.fonts.ready;
  } catch {
    // A failed font load still leaves the fallback, which draws a usable card.
  }
}
