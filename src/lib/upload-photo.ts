import { sampleDimensions } from './skin';

/**
 * The lookbook is the one place a photo leaves the device, and the image model
 * returns a 1:1 picture of about a megapixel. A phone photo of 4000+ px and
 * 5–12 MB carries nothing that picture can use, but it is uploaded once per
 * look and base64-encoded on the server each time. So the photo is shrunk once
 * in the page to a long edge of 2048 px at JPEG quality 0.9 — still twice the
 * resolution the model draws at — and that copy is what is sent.
 *
 * Nothing is lost by trying: a photo that is already small enough in a format
 * the model takes is sent untouched, and any failure (a format the browser
 * cannot decode, a canvas that will not encode, a result no smaller than an
 * original the model can read) sends the original file exactly as before.
 */
export const UPLOAD_MAX_EDGE = 2048;
export const UPLOAD_QUALITY = 0.9;

const SENT_AS_IS = ['image/jpeg', 'image/png', 'image/webp'];

export async function shrinkForUpload(file: File): Promise<File> {
  if (typeof createImageBitmap !== 'function' || typeof document === 'undefined') return file;
  let bitmap: ImageBitmap;
  try {
    // Orientation from EXIF is applied while decoding, because the canvas copy
    // has no EXIF left to carry it.
    bitmap = await createImageBitmap(file, { imageOrientation: 'from-image' });
  } catch {
    return file;
  }
  try {
    const longest = Math.max(bitmap.width, bitmap.height);
    if (!longest) return file;
    if (longest <= UPLOAD_MAX_EDGE && SENT_AS_IS.includes(file.type)) return file;

    const { width, height } = sampleDimensions(bitmap.width, bitmap.height, UPLOAD_MAX_EDGE);
    const canvas = document.createElement('canvas');
    canvas.width = width;
    canvas.height = height;
    const ctx = canvas.getContext('2d');
    if (!ctx) return file;
    // Transparent areas would turn black in a JPEG.
    ctx.fillStyle = '#fff';
    ctx.fillRect(0, 0, width, height);
    ctx.imageSmoothingQuality = 'high';
    ctx.drawImage(bitmap, 0, 0, width, height);
    const blob = await new Promise<Blob | null>((resolve) => canvas.toBlob(resolve, 'image/jpeg', UPLOAD_QUALITY));
    if (!blob || blob.size === 0) return file;
    // A bigger JPEG is still the one to send when the original is in a format
    // the image model does not read (GIF, AVIF, BMP, HEIC and the like).
    if (blob.size >= file.size && SENT_AS_IS.includes(file.type)) return file;
    return new File([blob], `${file.name.replace(/\.[^.]+$/, '') || 'photo'}.jpg`, { type: 'image/jpeg' });
  } catch {
    return file;
  } finally {
    bitmap.close();
  }
}
