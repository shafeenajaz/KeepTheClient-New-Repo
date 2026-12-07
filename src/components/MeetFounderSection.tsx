import { useState } from 'react';
import { SHAFEEN_AVATAR_URL } from '../data/retentionData';

const LINKEDIN_URL = 'https://www.linkedin.com/in/shafeen-ajaz-a6b664267/';

export function MeetFounderSection() {
  const [photoFailed, setPhotoFailed] = useState(false);

  return (
    <section
      id="founder"
      className="bg-light-surface-subtle border-b border-light-outline py-12 md:py-16 scroll-mt-24"
    >
      <div className="max-w-7xl mx-auto px-page-margin md:px-gutter-xl grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl lg:gap-12 items-center">
        {/* Left Column: Founder Portrait Card */}
        <div className="lg:col-span-5 flex flex-col items-center lg:items-start gap-gutter-md">
          {photoFailed ? (
            <div
              aria-label="Shafeen Ajaz, Founder & Client Retention Specialist"
              className="w-full max-w-[380px] aspect-[4/5] rounded-2xl bg-light-primary-tint text-light-on-primary-tint border border-light-outline shadow-[0_24px_56px_-14px_rgba(17,24,39,0.26)] flex items-center justify-center font-display text-[48px] font-extrabold"
            >
              SA
            </div>
          ) : (
            <div className="relative w-full max-w-[380px] aspect-[4/5] rounded-2xl overflow-hidden shadow-[0_24px_56px_-14px_rgba(17,24,39,0.26)] bg-light-surface-muted">
              <img
                src={SHAFEEN_AVATAR_URL}
                alt="Shafeen Ajaz, Founder & Client Retention Specialist"
                referrerPolicy="no-referrer"
                onError={() => setPhotoFailed(true)}
                className="w-full h-full object-cover object-[42%_42%] scale-[1.22] contrast-[1.07] saturate-[1.08] brightness-[0.98]"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_45%_42%,transparent_45%,rgba(17,24,39,0.28)_100%)]"
              />
            </div>
          )}

          <div className="flex flex-col gap-0.5 text-center lg:text-left">
            <span className="font-headline text-title-lg text-light-on-surface">
              Shafeen Ajaz
            </span>
            <span className="font-body text-body-sm text-light-on-surface-muted">
              Founder &amp; Client Retention Specialist
            </span>
          </div>
        </div>

        {/* Right Column: Founder Story & LinkedIn CTA */}
        <div className="lg:col-span-7 flex flex-col gap-gutter-md">
          <div className="flex flex-col gap-gutter-xs">
            <span className="inline-flex items-center gap-2 font-label text-label-md tracking-[0.06em] uppercase text-light-primary">
              <span
                className="inline-block w-5 h-[1.5px] bg-light-primary"
                aria-hidden="true"
              />
              <span>MEET THE FOUNDER</span>
            </span>
            <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-light-on-surface text-balance">
              Why I Started KeepTheClient
            </h2>
          </div>

          <div className="flex flex-col gap-3 font-body text-body-md text-light-on-surface-muted text-pretty max-w-2xl">
            <p>
              I&apos;ve been in the online marketing industry since 2017. I
              spent five years running my own agency before spending over five
              years working directly in customer success.
            </p>
            <p>
              One thing I&apos;ve noticed across the agencies I&apos;ve worked
              with is how much time, money, and effort goes into getting new
              clients compared to keeping the ones they already have.
            </p>
            <p>
              Agencies invest thousands into advertising, sales teams, sales
              training, and improving their close rates. But once a client
              signs, there often isn&apos;t nearly as much structure around what
              happens next.
            </p>
            <p>
              I&apos;ve worked inside agencies where improving customer success
              resulted in hundreds of thousands of dollars in additional
              revenue. These agencies didn&apos;t need to completely change how
              they acquired clients. They needed to get more out of the
              relationships they already had.
            </p>
            <p className="text-light-on-surface font-medium">
              I started KeepTheClient to help other agency owners do the same,
              without having to spend years figuring it out themselves.
            </p>
          </div>

          <div className="pt-gutter-xs">
            <a
              href={LINKEDIN_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-gutter-sm rounded-full bg-light-surface text-light-on-surface border border-light-outline px-gutter-lg py-2.5 font-label text-label-md hover:border-light-primary hover:text-light-primary transition-colors whitespace-nowrap focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary"
            >
              <svg
                className="w-4 h-4 fill-current shrink-0"
                viewBox="0 0 24 24"
                aria-hidden="true"
              >
                <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z" />
              </svg>
              <span>Connect with me on LinkedIn</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
