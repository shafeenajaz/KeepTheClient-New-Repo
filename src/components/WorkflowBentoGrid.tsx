import {
  DE_ESCALATION_STEPS,
  SAMPLE_ACCOUNTS,
  type DeEscalationStep,
  type SampleAccount,
} from '../data/retentionData';

interface WorkflowBentoGridProps {
  onSelectAccount: (account: SampleAccount) => void;
  onSelectStep: (step: DeEscalationStep) => void;
}

export function WorkflowBentoGrid({
  onSelectAccount,
  onSelectStep,
}: WorkflowBentoGridProps) {
  return (
    <section
      id="playbooks"
      className="max-w-7xl mx-auto px-page-margin md:px-gutter-xl py-section-md md:py-section-lg flex flex-col gap-gutter-xl scroll-mt-24"
    >
      <div className="max-w-2xl flex flex-col gap-gutter-sm">
        <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-light-on-surface text-balance">
          Habits that separate 24+ month agencies from churn-and-burn operations.
        </h2>
        <p className="font-body text-body-lg text-light-on-surface-muted text-pretty">
          Replace ad-hoc account firefighting with structured retention cadences
          your reps can run in minutes a week.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-lg items-stretch">
        {/* Bento Card 1: Score account health weekly (7 cols) */}
        <article
          data-component-id="card-bento-wide"
          data-component-type="card"
          data-component-variant="elevated"
          className="lg:col-span-7 h-full rounded-lg bg-light-surface border border-light-outline p-gutter-lg md:p-gutter-xl flex flex-col justify-between gap-gutter-lg"
        >
          <header className="flex flex-col gap-gutter-xs">
            <div className="flex flex-wrap items-center justify-between gap-gutter-sm">
              <h3 className="font-headline text-title-lg text-light-on-surface">
                Score account health weekly
              </h3>
              <span className="font-mono text-mono-md text-light-primary shrink-0">
                45-day early warning
              </span>
            </div>
            <p className="font-body text-body-md text-light-on-surface-muted text-pretty">
              CS reps log a 90-second pulse on delivery pace, ROI perception,
              and stakeholder depth so silent risk surfaces weeks before a
              cancellation email ever lands.
            </p>
          </header>

          <div className="rounded-md bg-light-surface-subtle border border-light-outline p-gutter-md flex flex-col gap-gutter-sm">
            {SAMPLE_ACCOUNTS.map((account, index) => {
              const isLast = index === SAMPLE_ACCOUNTS.length - 1;
              const dotClass =
                account.tier === 'healthy'
                  ? 'bg-light-primary'
                  : account.tier === 'watch'
                    ? 'bg-light-on-surface-muted'
                    : 'bg-light-on-surface';
              const badgeClass =
                account.tier === 'healthy'
                  ? 'bg-light-primary-tint text-light-on-primary-tint'
                  : account.tier === 'watch'
                    ? 'bg-light-surface-muted text-light-on-surface'
                    : 'bg-light-on-surface text-light-on-primary';

              return (
                <button
                  key={account.id}
                  type="button"
                  onClick={() => onSelectAccount(account)}
                  className={`w-full text-left flex flex-col sm:flex-row sm:items-center justify-between gap-gutter-sm cursor-pointer rounded-sm px-1.5 -mx-1.5 transition-colors duration-state-change ease-state-change hover:bg-light-surface-muted/60 focus-visible:outline focus-visible:outline-2 focus-visible:outline-light-primary ${
                    isLast ? 'pt-1 pb-1' : 'py-2 border-b border-light-outline'
                  }`}
                >
                  <div className="flex items-center gap-gutter-sm min-w-0">
                    <span
                      className={`inline-block w-2.5 h-2.5 rounded-full shrink-0 ${dotClass}`}
                      aria-hidden="true"
                    />
                    <span className="font-label text-label-lg text-light-on-surface">
                      {account.name}
                    </span>
                  </div>
                  <div className="flex items-center gap-gutter-md shrink-0">
                    <span className="font-mono text-mono-md text-light-on-surface-muted tabular-nums">
                      {account.retainer}
                    </span>
                    <span
                      className={`rounded-full px-gutter-sm py-1 font-label text-label-sm whitespace-nowrap ${badgeClass}`}
                    >
                      {account.statusLabel}
                    </span>
                  </div>
                </button>
              );
            })}
          </div>
        </article>

        {/* Bento Card 2: Lock in early wins (5 cols) */}
        <article
          data-component-id="card-bento-narrow"
          data-component-type="card"
          data-component-variant="action"
          className="lg:col-span-5 h-full rounded-lg bg-light-surface-subtle border border-light-outline p-gutter-lg md:p-gutter-xl flex flex-col justify-between gap-gutter-lg"
        >
          <header className="flex flex-col gap-gutter-xs">
            <h3 className="font-headline text-title-lg text-light-on-surface">
              Lock in early wins
            </h3>
            <p className="font-body text-body-md text-light-on-surface-muted text-pretty">
              Most churn is decided in month two. Our onboarding sprint aligns
              executive sponsors around one undeniable quick win by day 30.
            </p>
          </header>

          <ul className="flex flex-col gap-gutter-sm">
            <li className="flex items-center gap-gutter-sm">
              <span
                className="material-symbols-outlined text-title-md text-light-primary shrink-0"
                aria-hidden="true"
              >
                check_circle
              </span>
              <span className="font-body text-body-sm text-light-on-surface">
                Day 07 · Executive KPI alignment call
              </span>
            </li>
            <li className="flex items-center gap-gutter-sm">
              <span
                className="material-symbols-outlined text-title-md text-light-primary shrink-0"
                aria-hidden="true"
              >
                check_circle
              </span>
              <span className="font-body text-body-sm text-light-on-surface">
                Day 30 · First measurable quick-win recap
              </span>
            </li>
            <li className="flex items-center gap-gutter-sm">
              <span
                className="material-symbols-outlined text-title-md text-light-primary shrink-0"
                aria-hidden="true"
              >
                check_circle
              </span>
              <span className="font-body text-body-sm text-light-on-surface">
                Day 60 · Stakeholder pulse &amp; roadmap lock
              </span>
            </li>
            <li className="flex items-center gap-gutter-sm">
              <span
                className="material-symbols-outlined text-title-md text-light-primary shrink-0"
                aria-hidden="true"
              >
                check_circle
              </span>
              <span className="font-body text-body-sm text-light-on-surface">
                Day 90 · Renewal lock &amp; expansion anchor
              </span>
            </li>
          </ul>

          <footer className="pt-gutter-sm border-t border-light-outline flex items-center justify-between">
            <span className="font-mono text-mono-md text-light-primary">
              -41% early cancellations
            </span>
            <span className="font-label text-label-md text-light-on-surface-muted">
              Early Wins
            </span>
          </footer>
        </article>

        {/* Bento Card 3: Drive referrals & reviews (5 cols) */}
        <article
          data-component-id="card-bento-narrow"
          data-component-type="card"
          data-component-variant="action"
          className="lg:col-span-5 h-full rounded-lg bg-light-surface-subtle border border-light-outline p-gutter-lg md:p-gutter-xl flex flex-col justify-between gap-gutter-lg"
        >
          <header className="flex flex-col gap-gutter-xs">
            <h3 className="font-headline text-title-lg text-light-on-surface">
              Drive referrals &amp; reviews
            </h3>
            <p className="font-body text-body-md text-light-on-surface-muted text-pretty">
              Turn peak client momentum into warm referrals, video testimonials,
              and verified reviews with timed advocacy scripts.
            </p>
          </header>

          <div className="rounded-md bg-light-surface border border-light-outline p-gutter-md flex items-center justify-between gap-gutter-md">
            <div className="flex flex-col gap-gutter-xs">
              <span className="font-label text-label-sm text-light-on-surface-muted">
                Client Advocacy Lift
              </span>
              <span className="font-mono text-mono-lg text-light-primary tabular-nums">
                2.4x referrals
              </span>
            </div>
            <span
              className="material-symbols-outlined text-headline-lg text-light-primary shrink-0"
              aria-hidden="true"
            >
              north_east
            </span>
          </div>

          <footer className="pt-gutter-sm border-t border-light-outline flex items-center justify-between">
            <span className="font-mono text-mono-md text-light-primary">
              +38% review velocity
            </span>
            <span className="font-label text-label-md text-light-on-surface-muted">
              Advocacy
            </span>
          </footer>
        </article>

        {/* Bento Card 4: De-escalate tense accounts fast (7 cols) */}
        <article
          data-component-id="card-bento-wide"
          data-component-type="card"
          data-component-variant="elevated"
          className="lg:col-span-7 h-full rounded-lg bg-light-surface border border-light-outline p-gutter-lg md:p-gutter-xl flex flex-col justify-between gap-gutter-lg"
        >
          <header className="flex flex-col gap-gutter-xs">
            <div className="flex flex-wrap items-center justify-between gap-gutter-sm">
              <h3 className="font-headline text-title-lg text-light-on-surface">
                De-escalate tense accounts fast
              </h3>
              <span className="font-mono text-mono-md text-light-primary shrink-0">
                14-day save sprint
              </span>
            </div>
            <p className="font-body text-body-md text-light-on-surface-muted text-pretty">
              When a client pushes back on results or scope, reps follow a calm,
              repeatable de-escalation framework instead of improvising under
              pressure.
            </p>
          </header>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-gutter-md">
            {DE_ESCALATION_STEPS.map((item) => (
              <button
                key={item.step}
                type="button"
                onClick={() => onSelectStep(item)}
                className="text-left rounded-md bg-light-surface-subtle border border-light-outline p-gutter-md flex flex-col gap-gutter-xs cursor-pointer transition-colors duration-state-change ease-state-change hover:border-light-primary hover:bg-light-surface-muted/50 focus-visible:outline focus-visible:outline-2 focus-visible:outline-light-primary"
              >
                <span className="font-label text-label-sm text-light-on-surface-muted">
                  {item.step}
                </span>
                <span
                  className={`font-headline text-title-md ${
                    item.highlighted
                      ? 'text-light-primary'
                      : 'text-light-on-surface'
                  }`}
                >
                  {item.title}
                </span>
              </button>
            ))}
          </div>
        </article>

        {/* Bento Card 5: Proven escalation to management (5 cols) */}
        <article
          data-component-id="card-bento-narrow"
          data-component-type="card"
          data-component-variant="action"
          className="lg:col-span-5 h-full rounded-lg bg-light-surface-subtle border border-light-outline p-gutter-lg md:p-gutter-xl flex flex-col justify-between gap-gutter-lg"
        >
          <header className="flex flex-col gap-gutter-xs">
            <h3 className="font-headline text-title-lg text-light-on-surface">
              Proven escalation to management
            </h3>
            <p className="font-body text-body-md text-light-on-surface-muted text-pretty">
              Clear red-flag triggers tell reps exactly when and how to loop in
              leadership with a brief, so founders step in before churn
              happens.
            </p>
          </header>

          <ul className="flex flex-col gap-gutter-sm">
            <li className="flex items-center gap-gutter-sm">
              <span
                className="material-symbols-outlined text-title-md text-light-primary shrink-0"
                aria-hidden="true"
              >
                flag
              </span>
              <span className="font-body text-body-sm text-light-on-surface">
                Two missed check-ins or silent sponsor
              </span>
            </li>
            <li className="flex items-center gap-gutter-sm">
              <span
                className="material-symbols-outlined text-title-md text-light-primary shrink-0"
                aria-hidden="true"
              >
                flag
              </span>
              <span className="font-body text-body-sm text-light-on-surface">
                48-hour executive rescue brief template
              </span>
            </li>
          </ul>

          <footer className="pt-gutter-sm border-t border-light-outline flex items-center justify-between">
            <span className="font-mono text-mono-md text-light-primary">
              Zero surprise churn
            </span>
            <span className="font-label text-label-md text-light-on-surface-muted">
              Escalation
            </span>
          </footer>
        </article>

        {/* Bento Card 6: Account Health Scorecard (7 cols) */}
        <article
          data-component-id="card-bento-wide"
          data-component-type="card"
          data-component-variant="elevated"
          className="lg:col-span-7 h-full rounded-lg bg-light-surface border border-light-outline p-gutter-lg md:p-gutter-xl flex flex-col justify-between gap-gutter-lg"
        >
          <header className="flex flex-col gap-gutter-xs">
            <div className="flex flex-wrap items-center justify-between gap-gutter-sm">
              <h3 className="font-headline text-title-lg text-light-on-surface">
                Account Health Scorecard
              </h3>
              <span className="font-mono text-mono-md text-light-primary shrink-0">
                90-sec weekly pulse
              </span>
            </div>
            <p className="font-body text-body-md text-light-on-surface-muted text-pretty">
              Standardize how every CS rep grades client momentum across
              delivery velocity, perceived ROI, and executive sponsor depth so
              nothing lives only in a rep&apos;s head.
            </p>
          </header>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-gutter-md">
            <div className="rounded-md bg-light-surface-subtle border border-light-outline p-gutter-md flex flex-col gap-gutter-xs">
              <span className="font-label text-label-sm text-light-on-surface-muted">
                Delivery Pace
              </span>
              <span className="font-mono text-title-lg text-light-on-surface tabular-nums">
                96 / 100
              </span>
            </div>
            <div className="rounded-md bg-light-surface-subtle border border-light-outline p-gutter-md flex flex-col gap-gutter-xs">
              <span className="font-label text-label-sm text-light-on-surface-muted">
                ROI Perception
              </span>
              <span className="font-mono text-title-lg text-light-primary tabular-nums">
                88 / 100
              </span>
            </div>
            <div className="rounded-md bg-light-surface-subtle border border-light-outline p-gutter-md flex flex-col gap-gutter-xs">
              <span className="font-label text-label-sm text-light-on-surface-muted">
                Sponsor Depth
              </span>
              <span className="font-mono text-title-lg text-light-on-surface tabular-nums">
                62 / 100
              </span>
            </div>
          </div>
        </article>
      </div>
    </section>
  );
}
