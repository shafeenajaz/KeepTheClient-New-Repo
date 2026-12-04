interface ProofMetric {
  value: string;
  description: string;
}

const FOUNDER_PROOF_METRICS: ProofMetric[] = [
  {
    value: '$320K+',
    description: 'Average additional revenue generated per agency in 1 year.',
  },
  {
    value: '114.7%',
    description: 'Average increase in client LTV per agency.',
  },
  {
    value: '$2M+',
    description: 'Client portfolios managed.',
  },
  {
    value: '5+ years',
    description: 'Hands-on customer success experience.',
  },
];

export function FounderProofSection() {
  return (
    <section
      id="results"
      className="bg-light-surface-subtle border-y border-light-outline py-section-sm md:py-section-md scroll-mt-24"
    >
      <div className="max-w-7xl mx-auto px-page-margin md:px-gutter-xl flex flex-col gap-gutter-xl">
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
      </div>
    </section>
  );
}
