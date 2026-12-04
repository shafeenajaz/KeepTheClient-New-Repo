const QUALIFICATION_ITEMS = [
  'You have an established base of recurring clients.',
  'You want to increase client LTV and generate more revenue from existing accounts.',
  "You're ready to build a customer success operation that doesn't depend on you.",
];

export function WhoWeWorkWithSection() {
  return (
    <section
      id="fit"
      className="bg-light-surface border-b border-light-outline py-10 md:py-12 scroll-mt-24"
    >
      <div className="max-w-5xl mx-auto px-page-margin md:px-gutter-xl flex flex-col items-center gap-gutter-lg">
        {/* Centered Header */}
        <div className="max-w-2xl text-center flex flex-col items-center gap-gutter-xs">
          <span className="font-label text-label-md tracking-[0.06em] uppercase text-light-on-surface-muted">
            WHO WE WORK WITH
          </span>

          <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-light-on-surface text-balance">
            Built for Retainer-Based Agencies.
          </h2>

          <p className="font-body text-body-md text-light-on-surface-muted text-pretty">
            Whether you run an SEO agency, paid advertising agency, AI
            implementation agency, or another recurring-service agency,
            KeepTheClient is designed for you if:
          </p>
        </div>

        {/* 3 Compact Horizontal Criteria */}
        <ul className="w-full grid grid-cols-1 md:grid-cols-3 gap-gutter-lg py-gutter-xs">
          {QUALIFICATION_ITEMS.map((item) => (
            <li key={item} className="flex items-start gap-gutter-sm">
              <span
                className="material-symbols-outlined text-title-md text-light-primary shrink-0 mt-0.5"
                aria-hidden="true"
              >
                check_circle
              </span>
              <span className="font-body text-body-md text-light-on-surface text-pretty">
                {item}
              </span>
            </li>
          ))}
        </ul>

        {/* Centered Closing Statement */}
        <p className="max-w-2xl text-center pt-gutter-md border-t border-light-outline font-headline font-semibold text-title-md md:text-title-lg text-light-on-surface text-balance">
          If you&apos;ve figured out how to get clients, we&apos;ll help you
          keep and grow them.
        </p>
      </div>
    </section>
  );
}
