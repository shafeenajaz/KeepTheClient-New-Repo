import { useState } from 'react';
import { SHAFEEN_AVATAR_URL } from '../data/retentionData';

interface AuditCtaSectionProps {
  onOpenBooking: () => void;
}

export function AuditCtaSection({ onOpenBooking }: AuditCtaSectionProps) {
  const [avatarFailed, setAvatarFailed] = useState(false);

  return (
    <section
      id="audit"
      className="max-w-7xl mx-auto px-page-margin md:px-gutter-xl py-section-md md:py-section-lg scroll-mt-24"
    >
      <div className="rounded-lg bg-light-primary text-light-on-primary p-gutter-xl md:p-section-md flex flex-col lg:flex-row lg:items-center justify-between gap-gutter-xl">
        <div className="max-w-2xl flex flex-col sm:flex-row sm:items-start gap-gutter-lg">
          {avatarFailed ? (
            <div
              aria-label="Shafeen, CEO of keeptheclient.co"
              className="w-20 h-20 md:w-24 md:h-24 rounded-full bg-light-primary-tint text-light-on-primary-tint border-2 border-light-primary-tint shrink-0 flex items-center justify-center font-display text-headline-lg font-extrabold"
            >
              S
            </div>
          ) : (
            <img
              src={SHAFEEN_AVATAR_URL}
              alt="Shafeen, CEO of keeptheclient.co"
              referrerPolicy="no-referrer"
              onError={() => setAvatarFailed(true)}
              className="w-20 h-20 md:w-24 md:h-24 rounded-full object-cover object-[50%_45%] border-2 border-light-primary-tint shrink-0"
            />
          )}

          <div className="flex flex-col gap-gutter-sm">
            <h2 className="font-display text-headline-lg-mobile md:text-headline-lg text-light-on-primary text-balance">
              Book a retention call with Shafeen, our CEO.
            </h2>
            <p className="font-body text-body-lg text-light-primary-tint text-pretty">
              With 5 years running his own agency and 5+ years leading customer
              success for agencies, Shafeen brings 10 years of hands-on CS
              experience across industries to help uncover the hidden LTV upside
              in your retainer roster.
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-gutter-md shrink-0">
          <button
            type="button"
            onClick={onOpenBooking}
            data-component-id="button-inverted"
            data-component-type="button"
            data-component-variant="inverted"
            className="inline-flex items-center justify-center rounded-full bg-light-surface text-light-on-surface px-gutter-xl py-3.5 font-label text-label-lg hover:bg-light-primary-tint transition-colors duration-state-change ease-state-change whitespace-nowrap cursor-pointer focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-surface"
          >
            <span className="font-label text-label-lg">
              Book call with Shafeen
            </span>
          </button>
        </div>
      </div>
    </section>
  );
}
