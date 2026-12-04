import { useState } from 'react';
import { SHAFEEN_AVATAR_URL } from '../data/retentionData';

interface AuditCtaSectionProps {
  onOpenBooking: () => void;
}

const CALL_TAKEAWAYS = [
  'Spot why clients are leaving earlier than they should.',
  'See how much more revenue you can make from existing clients.',
  'Find the gaps in your onboarding and regular client check-ins.',
  'Walk away with clear next steps to boost your client LTV.',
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
              Discover How Much Revenue You&apos;re Leaving on the Table.
            </h2>

            <p className="font-body text-body-lg text-light-on-surface-muted text-pretty max-w-xl">
              Book a 1-on-1 retention audit with Shafeen to see how you can make
              more from the clients you already have.
            </p>

            <p className="font-body text-body-md text-light-on-surface-muted text-pretty max-w-xl">
              With 5+ years of hands-on customer success experience across
              industries, Shafeen will help you spot where clients are churning,
              fix the gaps, and build a clear plan to grow client LTV without
              constantly chasing new clients.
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
              15 minutes · 1-on-1 · No obligation.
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
              <img
                src={SHAFEEN_AVATAR_URL}
                alt="Shafeen, Founder & Client Retention Specialist"
                referrerPolicy="no-referrer"
                onError={() => setAvatarFailed(true)}
                className="w-16 h-16 md:w-20 md:h-20 rounded-full object-cover object-[50%_45%] border border-light-outline shrink-0"
              />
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
              What we&apos;ll cover in 15 minutes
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
