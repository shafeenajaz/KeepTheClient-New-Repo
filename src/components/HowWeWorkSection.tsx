interface ProcessStep {
  number: string;
  title: string;
  icon: string;
  description: string;
}

const PROCESS_STEPS: ProcessStep[] = [
  {
    number: '01',
    title: 'Diagnose',
    icon: 'troubleshoot',
    description:
      'We review your onboarding, churn patterns, client feedback, and how your team manages accounts to find the fastest ways to boost client LTV.',
  },
  {
    number: '02',
    title: 'Build & Install',
    icon: 'build',
    description:
      'We build and install custom retention systems, regular client check-ins, and call scripts tailored to your agency, your team, and your clients.',
  },
  {
    number: '03',
    title: 'Train & Optimize',
    icon: 'trending_up',
    description:
      'We train your team to run the playbook, track retention metrics, spot upsell opportunities, and keep improving results over time.',
  },
];

export function HowWeWorkSection() {
  return (
    <section
      id="process"
      className="bg-light-surface border-b border-light-outline py-12 md:py-14 scroll-mt-24"
    >
      <div className="max-w-7xl mx-auto px-page-margin md:px-gutter-xl flex flex-col gap-gutter-xl">
        {/* Centered Header */}
        <div className="max-w-3xl mx-auto text-center flex flex-col items-center gap-gutter-sm">
          <span className="font-label text-label-md tracking-[0.06em] uppercase text-light-on-surface-muted">
            HOW WE WORK TOGETHER
          </span>

          <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-light-on-surface text-balance">
            We Don&apos;t Just Tell You What to Fix. We Help You Fix It.
          </h2>

          <p className="font-body text-body-lg text-light-on-surface-muted text-pretty max-w-2xl">
            From finding where clients are slipping away to installing the
            systems and training your team, we work alongside you from start to
            finish.
          </p>
        </div>

        {/* 3 Equal-Width Horizontal Steps */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-gutter-xl pt-gutter-sm">
          {PROCESS_STEPS.map((step, index) => {
            const hasConnector = index < PROCESS_STEPS.length - 1;

            return (
              <div
                key={step.number}
                className="flex flex-col gap-gutter-md"
              >
                <div className="flex items-center gap-gutter-sm">
                  <div className="flex items-center gap-gutter-sm shrink-0">
                    <span className="font-display text-[28px] leading-none font-extrabold text-light-primary tabular-nums">
                      {step.number}
                    </span>
                    <span
                      className="w-8 h-8 rounded-sm bg-light-primary-tint text-light-primary inline-flex items-center justify-center shrink-0"
                      aria-hidden="true"
                    >
                      <span className="material-symbols-outlined text-[18px]">
                        {step.icon}
                      </span>
                    </span>
                  </div>

                  {hasConnector && (
                    <div
                      className="hidden md:flex items-center flex-1 gap-1.5 pl-gutter-sm"
                      aria-hidden="true"
                    >
                      <span className="h-px flex-1 bg-light-outline" />
                      <span className="material-symbols-outlined text-[16px] text-light-on-surface-muted/60 shrink-0">
                        arrow_forward
                      </span>
                    </div>
                  )}
                </div>

                <div className="flex flex-col gap-gutter-xs">
                  <h3 className="font-headline text-title-lg text-light-on-surface">
                    {step.title}
                  </h3>
                  <p className="font-body text-body-md text-light-on-surface-muted text-pretty">
                    {step.description}
                  </p>
                </div>
              </div>
            );
          })}
        </div>

        {/* Centered Closing Statement */}
        <div className="max-w-2xl mx-auto text-center pt-gutter-lg border-t border-light-outline">
          <p className="font-headline font-semibold text-title-lg text-light-on-surface text-balance">
            Our goal isn&apos;t to make your agency dependent on us. It&apos;s to
            build a customer success department that can consistently retain and
            grow your clients without relying on you.
          </p>
        </div>
      </div>
    </section>
  );
}
