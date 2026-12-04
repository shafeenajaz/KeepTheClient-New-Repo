const GOOD_FIT_ITEMS = [
  'You sell recurring monthly retainer services.',
  'You have an established base of active clients.',
  "You're struggling with client churn or stagnant MRR.",
  'You want to increase revenue through upsells, referrals, and longer client relationships.',
  "You want to build a customer success department that doesn't rely on the agency owner.",
  "You're willing to implement new systems and improve how your agency manages clients.",
];

const NOT_GOOD_FIT_ITEMS = [
  "You're still trying to acquire your first few clients.",
  'Your business primarily relies on one-off projects.',
  "You're looking for lead generation or client acquisition services.",
  "You're looking for a quick fix rather than a sustainable retention strategy.",
  "You're unwilling to address underlying service delivery issues.",
];

export function WhoWeWorkWithSection() {
  return (
    <section
      id="fit"
      className="bg-light-surface border-b border-light-outline py-section-md md:py-section-lg scroll-mt-24"
    >
      <div className="max-w-6xl mx-auto px-page-margin md:px-gutter-xl flex flex-col gap-gutter-xl">
        {/* Centered Header */}
        <div className="max-w-2xl mx-auto text-center flex flex-col items-center gap-gutter-sm">
          <span className="font-label text-label-md tracking-[0.06em] uppercase text-light-on-surface-muted">
            WHO WE WORK WITH
          </span>

          <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-light-on-surface text-balance">
            Is KeepTheClient Right for Your Agency?
          </h2>

          <p className="font-body text-body-lg text-light-on-surface-muted text-pretty">
            We work with established retainer-based agencies that want to
            generate more revenue from their existing clients and build more
            predictable, sustainable growth.
          </p>
        </div>

        {/* Two Qualification Columns */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-gutter-lg items-stretch">
          {/* Left Column: Positive Fit (slightly emphasized) */}
          <div className="rounded-lg bg-light-primary-tint/35 border border-light-primary/30 p-gutter-lg md:p-gutter-xl flex flex-col gap-gutter-md">
            <h3 className="font-headline text-title-lg text-light-on-surface">
              We&apos;re a Good Fit If:
            </h3>

            <ul className="flex flex-col gap-gutter-sm">
              {GOOD_FIT_ITEMS.map((item) => (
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
          </div>

          {/* Right Column: Not a Fit (subdued neutral) */}
          <div className="rounded-lg bg-light-surface-subtle border border-light-outline p-gutter-lg md:p-gutter-xl flex flex-col gap-gutter-md">
            <h3 className="font-headline text-title-lg text-light-on-surface">
              We&apos;re Not a Good Fit If:
            </h3>

            <ul className="flex flex-col gap-gutter-sm">
              {NOT_GOOD_FIT_ITEMS.map((item) => (
                <li key={item} className="flex items-start gap-gutter-sm">
                  <span
                    className="material-symbols-outlined text-title-md text-light-on-surface-muted/75 shrink-0 mt-0.5"
                    aria-hidden="true"
                  >
                    close
                  </span>
                  <span className="font-body text-body-md text-light-on-surface-muted text-pretty">
                    {item}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Centered Closing Statement */}
        <p className="max-w-2xl mx-auto text-center font-headline font-semibold text-title-lg text-light-on-surface text-balance">
          If you&apos;ve already figured out how to get clients, we&apos;ll help
          you build the systems to keep and grow them.
        </p>
      </div>
    </section>
  );
}
