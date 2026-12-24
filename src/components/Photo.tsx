import type { ImgHTMLAttributes } from 'react';

/** The AVIF copies `tools/make-photo-variants.mjs` writes, by folder under public/. */
const WIDTHS: Record<string, number[]> = { samples: [200, 340, 510, 640], photos: [480, 640] };

interface PhotoProps extends ImgHTMLAttributes<HTMLImageElement> {
  /** The original JPEG, in public/samples or public/photos. */
  src: string;
  alt: string;
  /** Width the layout gives the photo, so the browser can pick the smallest sharp file. */
  sizes: string;
}

/**
 * A photograph in AVIF, with the original JPEG as `src` for browsers without
 * AVIF and for image search. For display only: the reading of a sample always
 * runs on the JPEG itself, so its colors never depend on these copies.
 */
export function Photo({ src, alt, sizes, ...rest }: PhotoProps) {
  const [, folder, name] = /^\/(samples|photos)\/([^/]+)\.jpg$/.exec(src) ?? [];
  const widths = folder ? WIDTHS[folder] : undefined;
  // `src` comes last: set earlier on a client render, it starts its own download.
  const img = <img {...rest} alt={alt} src={src} />;
  if (!widths) return img;
  return (
    <picture>
      <source
        type="image/avif"
        sizes={sizes}
        srcSet={widths.map((width) => `/${folder}/v/${name}-${width}.avif ${width}w`).join(', ')}
      />
      {img}
    </picture>
  );
}
