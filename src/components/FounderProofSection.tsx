interface ProofMetric {
  value: string;
  description: string;
}

const FOUNDER_PROOF_METRICS: ProofMetric[] = [
  {
    value: '$320K+',
    description: 'Average additional annual revenue per agency',
  },
  {
    value: '114.7%',
    description: 'Average increase in client LTV',
  },
  {
    value: '$2M+',
    description: 'Client portfolios managed.',
  },
  {
    value: '5+ years',
    description: 'Customer success experience',
  },
];

interface CaseStudy {
  agencyType: string;
  before: string;
  after: string;
  lift: string;
  liftLabel: string;
}

const CASE_STUDIES: CaseStudy[] = [
  {
    agencyType: 'AI Implementation Agency',
    before: '2.5 months',
    after: '7.1 months',
    lift: '184%',
    liftLabel: 'increase in average client lifespan',
  },
  {
    agencyType: 'SEO Marketing Agency',
    before: '5 months',
    after: '9 months',
    lift: '80%',
    liftLabel: 'increase in average client lifespan',
  },
];

export function FounderProofSection() {
  return (
    <section
      id="results"
      className="bg-light-surface-subtle border-y border-light-outline py-10 md:py-12 scroll-mt-24"
    >
      <div className="max-w-7xl mx-auto px-page-margin md:px-gutter-xl flex flex-col gap-gutter-lg">
        <div className="max-w-2xl flex flex-col gap-gutter-sm">
          <span className="font-label text-label-md text-light-primary">
            Real Agency Experience. Proven Retention Results.
          </span>
          <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-light-on-surface text-balance">
            Built on Years of Hands-On Agency Experience.
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-gutter-md items-stretch">
          {FOUNDER_PROOF_METRICS.map((metric) => (
            <div
              key={metric.value}
              className="rounded-md bg-light-surface border border-light-outline p-gutter-lg flex flex-col gap-gutter-sm"
            >
              <span className="font-mono text-mono-lg text-light-primary tabular-nums">
                {metric.value}
              </span>
              <p className="font-body text-body-sm text-light-on-surface-muted text-pretty">
                {metric.description}
              </p>
            </div>
          ))}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-gutter-md items-stretch">
          {CASE_STUDIES.map((study) => (
            <div
              key={study.agencyType}
              className="rounded-md bg-light-surface border border-light-outline p-gutter-lg flex flex-col sm:flex-row sm:items-center justify-between gap-gutter-md"
            >
              <div className="flex flex-col gap-2 min-w-0">
                <span className="font-headline text-title-md text-light-on-surface">
                  {study.agencyType}
                </span>
                <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
                  <div className="flex items-baseline gap-1.5">
                    <span className="font-label text-label-sm text-light-on-surface-muted">
                      Before
                    </span>
                    <span className="font-label text-label-lg text-light-on-surface tabular-nums">
                      {study.before}
                    </span>
                  </div>
                  <span
                    className="material-symbols-outlined text-[16px] text-light-on-surface-muted shrink-0"
                    aria-hidden="true"
                  >
                    arrow_forward
                  </span>
                  <div className="flex items-baseline gap-1.5">
                    <span className="font-label text-label-sm text-light-primary">
                      After
                    </span>
                    <span className="font-label text-label-lg text-light-primary tabular-nums">
                      {study.after}
                    </span>
                  </div>
                </div>
              </div>

              <div className="rounded-sm bg-light-primary-tint/60 border border-light-primary/15 px-3.5 py-2.5 flex flex-col sm:items-end sm:text-right shrink-0">
                <span className="font-mono text-[22px] leading-tight font-extrabold text-light-primary tabular-nums">
                  {study.lift}
                </span>
                <span className="font-body text-body-sm text-light-on-surface-muted">
                  {study.liftLabel}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
