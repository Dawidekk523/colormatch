import { useCallback, useEffect, useRef, useState } from 'react';
import { DEFAULT_LOCALE, getStrings, type Locale } from '../lib/i18n/client';
import { Photo } from './Photo';

interface TipMedia {
  photo: string;
  position: string;
  filter?: string;
}

const TIP_MEDIA: TipMedia[] = [
  { photo: '/samples/light-warm.jpg', position: '50% 30%' },
  {
    photo: '/samples/light-warm.jpg',
    position: '50% 30%',
    filter: 'sepia(0.5) saturate(1.35) brightness(0.94)',
  },
  { photo: '/samples/light-cool.jpg', position: '50% 40%' },
  { photo: '/samples/golden-warm.jpg', position: '50% 35%' },
  { photo: '/samples/deep-cool.jpg', position: '50% 28%' },
  { photo: '/samples/light-cool.jpg', position: '50% 30%' },
];

export function PhotoTips({ locale = DEFAULT_LOCALE }: { locale?: Locale }) {
  const t = getStrings(locale).photoTips;
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDialogElement>(null);

  const triggerRef = useRef<HTMLButtonElement>(null);

  /** Runs however the dialog was closed, Escape included. */
  const onClosed = useCallback(() => {
    setOpen(false);
    triggerRef.current?.focus();
  }, []);

  useEffect(() => {
    const dialog = ref.current;
    if (!dialog) return;
    if (open && !dialog.open) dialog.showModal();
  }, [open]);

  return (
    <>
      <button
        ref={triggerRef}
        type="button"
        className="btn btn--quiet btn--small"
        onClick={() => setOpen(true)}
      >
        {t.triggerButton}
      </button>

      {open ? (
        <dialog ref={ref} className="sheet" onClose={onClosed} aria-labelledby="photo-tips-heading">
          <div className="sheet__body stack">
            <h2 id="photo-tips-heading">{t.heading}</h2>
            <p className="note">{t.intro}</p>

            <ul className="tip-list">
              {t.tips.map((tip, index) => {
                const media = TIP_MEDIA[index]!;
                return (
                  <li key={tip.title}>
                    <span className="tip-list__shot">
                      <Photo
                        src={media.photo}
                        alt=""
                        sizes="84px"
                        width={96}
                        height={96}
                        loading="lazy"
                        decoding="async"
                        style={{ objectPosition: media.position, filter: media.filter }}
                      />
                      {tip.caption ? <span className="tip-list__flag">{tip.caption}</span> : null}
                    </span>
                    <span className="tip-list__words">
                      <strong>{tip.title}</strong>
                      <span>{tip.detail}</span>
                    </span>
                  </li>
                );
              })}
            </ul>

            <div className="cluster">
              <button type="button" className="btn btn--primary" onClick={() => ref.current?.close()}>
                {t.gotIt}
              </button>
            </div>
          </div>
        </dialog>
      ) : null}
    </>
  );
}
