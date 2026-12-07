import { useState } from 'react';
import { SHAFEEN_AVATAR_URL } from '../data/retentionData';

interface AuditCtaSectionProps {
  onOpenBooking: () => void;
}

const CALL_TAKEAWAYS = [
  'How long your clients are currently staying.',
  'Why your clients are typically leaving.',
  'What opportunities exist to improve retention and grow client LTV.',
  'Whether KeepTheClient could help your agency.',
];

export function AuditCtaSection({ onOpenBooking }: AuditCtaSectionProps) {
  const [avatarFailed, setAvatarFailed] = useState(false);

  return (
    <section
      id="audit"
      className="bg-light-surface py-12 md:py-16 scroll-mt-24"
    >
      <div className="max-w-7xl mx-auto px-page-margin md:px-gutter-xl">
        <div className="rounded-lg bg-light-surface border border-light-primary/35 shadow-[0_14px_40px_-14px_rgba(6,95,70,0.16)] overflow-hidden grid grid-cols-1 lg:grid-cols-12 items-stretch">
        {/* Left Column: Editorial Headline, Bio & Primary CTA */}
        <div className="lg:col-span-7 p-gutter-lg md:p-gutter-xl lg:p-12 flex flex-col justify-between gap-gutter-xl">
          <div className="flex flex-col gap-gutter-md">
            <span className="font-label text-label-md text-light-primary">
              Free 15-Minute Retention Audit
            </span>

            <h2 className="font-display text-headline-lg-mobile md:text-headline-lg text-light-on-surface text-balance max-w-xl">
              Let&apos;s Talk About Your Agency&apos;s Client Retention
            </h2>

            <p className="font-body text-body-lg text-light-on-surface-muted text-pretty max-w-xl">
              Book a free 15-minute call with me to discuss how your agency
              currently manages clients, where you&apos;re struggling with
              retention, and whether there are opportunities to generate more
              revenue from your existing client base.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-gutter-md">
            <button
              type="button"
              onClick={onOpenBooking}
              data-component-id="button-audit-cta"
              data-component-type="button"
              data-component-variant="primary"
              className="inline-flex items-center justify-center gap-gutter-sm rounded-full bg-light-primary text-light-on-primary px-gutter-xl py-3.5 font-label text-label-lg hover:bg-light-primary-hover transition-colors whitespace-nowrap cursor-pointer focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary"
            >
              <span className="font-label text-label-lg">
                Book Your Free Retention Audit
              </span>
              <span
                className="material-symbols-outlined text-title-lg"
                aria-hidden="true"
              >
                arrow_forward
              </span>
            </button>

            <span className="font-body text-body-sm text-light-on-surface-muted">
              15 minutes. No obligation.
            </span>
          </div>
        </div>

        {/* Right Column: Founder Card & Call Takeaways */}
        <div className="lg:col-span-5 bg-light-primary-tint/50 border-t lg:border-t-0 lg:border-l border-light-primary/15 p-gutter-lg md:p-gutter-xl flex flex-col justify-center gap-gutter-lg">
          <div className="flex items-center gap-gutter-md">
            {avatarFailed ? (
              <div
                aria-label="Shafeen, Founder & Client Retention Specialist"
                className="w-16 h-16 md:w-20 md:h-20 rounded-full bg-light-primary-tint text-light-on-primary-tint border border-light-outline shrink-0 flex items-center justify-center font-display text-title-lg font-extrabold"
              >
                S
              </div>
            ) : (
              <div className="w-16 h-16 md:w-20 md:h-20 rounded-full overflow-hidden border border-light-outline shrink-0">
                <img
                  src={SHAFEEN_AVATAR_URL}
                  alt="Shafeen, Founder & Client Retention Specialist"
                  referrerPolicy="no-referrer"
                  onError={() => setAvatarFailed(true)}
                  className="w-full h-full object-cover object-[50%_58%] [transform:scale(1.65)_translateX(13.5%)] contrast-[1.07] saturate-[1.08] brightness-[0.98]"
                />
              </div>
            )}

            <div className="flex flex-col gap-gutter-xs min-w-0">
              <span className="font-headline text-title-lg text-light-on-surface">
                Shafeen
              </span>
              <span className="font-body text-body-sm text-light-on-surface-muted">
                Founder &amp; Client Retention Specialist · keeptheclient.co
              </span>
            </div>
          </div>

          <div className="pt-gutter-lg border-t border-light-primary/15 flex flex-col gap-gutter-md">
            <span className="font-label text-label-md text-light-on-surface">
              What we&apos;ll discuss:
            </span>

            <ul className="flex flex-col gap-gutter-sm">
              {CALL_TAKEAWAYS.map((item) => (
                <li key={item} className="flex items-start gap-gutter-sm">
                  <span
                    className="material-symbols-outlined text-title-md text-light-primary shrink-0 mt-0.5"
                    aria-hidden="true"
                  >
                    check_circle
                  </span>
                  <span className="font-body text-body-sm text-light-on-surface-muted">
                    {item}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </div>
        </div>
      </div>
    </section>
  );
}
