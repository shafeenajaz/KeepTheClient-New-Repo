import { useState } from 'react';
import { SHAFEEN_AVATAR_URL } from '../data/retentionData';

const LINKEDIN_URL = 'https://www.linkedin.com/in/shafeen-ajaz-a6b664267/';

export function MeetFounderSection() {
  const [photoFailed, setPhotoFailed] = useState(false);

  return (
    <section
      id="founder"
      className="bg-light-surface-subtle border-y border-light-outline py-section-md md:py-section-lg scroll-mt-24"
    >
      <div className="max-w-6xl mx-auto px-page-margin md:px-gutter-xl grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-center">
        {/* Left Column: Founder Photograph & Attribution */}
        <div className="lg:col-span-4 flex flex-col items-center lg:items-start gap-gutter-md">
          {photoFailed ? (
            <div
              aria-label="Shafeen Ajaz, Founder & Client Retention Specialist"
              className="w-full max-w-[260px] aspect-square rounded-lg bg-light-primary-tint text-light-on-primary-tint border border-light-outline flex items-center justify-center font-display text-[48px] font-extrabold"
            >
              SA
            </div>
          ) : (
            <img
              src={SHAFEEN_AVATAR_URL}
              alt="Shafeen Ajaz, Founder & Client Retention Specialist"
              referrerPolicy="no-referrer"
              onError={() => setPhotoFailed(true)}
              className="w-full max-w-[260px] aspect-square rounded-lg object-cover object-[50%_40%] border border-light-outline"
            />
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
        <div className="lg:col-span-8 flex flex-col gap-gutter-md">
          <div className="flex flex-col gap-gutter-xs">
            <span className="font-label text-label-md tracking-[0.06em] uppercase text-light-primary">
              MEET THE FOUNDER
            </span>
            <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-light-on-surface text-balance">
              Built by an Agency Operator, Not Just a Consultant.
            </h2>
          </div>

          <div className="flex flex-col gap-3 font-body text-body-md text-light-on-surface-muted text-pretty max-w-2xl">
            <p className="text-light-on-surface font-medium">
              I&apos;m Shafeen, the founder of KeepTheClient.
            </p>
            <p>
              I&apos;ve been in the online marketing industry since 2017,
              spending five years running my own agency and over five years
              working directly in customer success.
            </p>
            <p>
              I&apos;ve experienced firsthand how difficult it is to scale an
              agency when you&apos;re constantly replacing lost clients, and how
              much easier growth becomes when you fix client retention.
            </p>
            <p>
              I started KeepTheClient because too many agencies invest heavily
              in everything that happens before the sale, while neglecting
              everything that happens after it.
            </p>
            <p>
              My mission is simple: help agencies keep their clients longer,
              make more from every client relationship, and build businesses
              that are easier to scale.
            </p>
          </div>

          <div className="pt-gutter-xs">
            <a
              href={LINKEDIN_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-gutter-sm rounded-full bg-light-surface text-light-on-surface border border-light-outline px-gutter-lg py-2.5 font-label text-label-md hover:border-light-primary hover:text-light-primary transition-colors duration-state-change ease-state-change whitespace-nowrap focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary"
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
