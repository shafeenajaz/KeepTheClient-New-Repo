import {
  DE_ESCALATION_STEPS,
  SAMPLE_ACCOUNTS,
  type DeEscalationStep,
  type SampleAccount,
} from '../data/retentionData';

interface WorkflowBentoGridProps {
  onSelectAccount: (account: SampleAccount) => void;
  onSelectStep: (step: DeEscalationStep) => void;
  onBookAuditClick: () => void;
}

export function WorkflowBentoGrid({
  onSelectAccount,
  onSelectStep,
  onBookAuditClick,
}: WorkflowBentoGridProps) {
  return (
    <section
      id="playbooks"
      className="max-w-7xl mx-auto px-page-margin md:px-gutter-xl py-section-md md:py-section-lg flex flex-col gap-gutter-xl scroll-mt-24"
    >
      {/* Signature Offer Header */}
      <div className="max-w-3xl mx-auto text-center flex flex-col items-center gap-gutter-sm">
        <span className="font-label text-label-md tracking-[0.06em] uppercase text-light-on-surface-muted">
          OUR SIGNATURE OFFER
        </span>

        <h2 className="font-display text-headline-lg-mobile md:text-[42px] md:leading-[48px] tracking-[-0.9px] font-extrabold text-light-primary text-balance">
          The After The Sale Install™
        </h2>

        <p className="font-headline text-title-lg text-light-on-surface text-balance">
          Your agency&apos;s complete customer success infrastructure, built and
          installed for you.
        </p>

        <p className="font-body text-body-lg text-light-on-surface-muted text-pretty max-w-2xl">
          We work directly with your agency to build, implement, and optimize
          the customer success systems that keep clients longer, generate more
          revenue from existing accounts, and make your agency easier to scale.
        </p>
      </div>

      {/* Deliverables Subheading + Bento Grid */}
      <div className="flex flex-col gap-gutter-lg">
        <h3 className="font-headline text-title-lg md:text-[24px] md:leading-[32px] text-light-on-surface text-center">
          What&apos;s Included in Your Install
        </h3>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-lg items-stretch">
          {/* Bento Card 1: Weekly Account Health Scoring System (7 cols) */}
          <article
            data-component-id="card-bento-wide"
            data-component-type="card"
            data-component-variant="elevated"
            className="lg:col-span-7 h-full rounded-lg bg-light-surface border border-light-outline p-gutter-lg md:p-gutter-xl flex flex-col justify-between gap-gutter-lg"
          >
            <header className="flex flex-col gap-gutter-xs">
              <div className="flex flex-wrap items-center justify-between gap-gutter-sm">
                <h4 className="font-headline text-title-lg text-light-on-surface">
                  Weekly Account Health Scoring System
                </h4>
                <span className="font-mono text-mono-md text-light-primary shrink-0">
                  45-day early warning
                </span>
              </div>
              <p className="font-body text-body-md text-light-on-surface-muted text-pretty">
                We build and configure a 90-second weekly pulse inside your
                workflow covering delivery pace, ROI perception, and stakeholder
                depth—so silent risk surfaces before a cancellation email ever
                lands.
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
                      isLast
                        ? 'pt-1 pb-1'
                        : 'py-2 border-b border-light-outline'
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

          {/* Bento Card 2: 90-Day Quick-Win Onboarding System (5 cols) */}
          <article
            data-component-id="card-bento-narrow"
            data-component-type="card"
            data-component-variant="action"
            className="lg:col-span-5 h-full rounded-lg bg-light-surface-subtle border border-light-outline p-gutter-lg md:p-gutter-xl flex flex-col justify-between gap-gutter-lg"
          >
            <header className="flex flex-col gap-gutter-xs">
              <h4 className="font-headline text-title-lg text-light-on-surface">
                90-Day Quick-Win Onboarding System
              </h4>
              <p className="font-body text-body-md text-light-on-surface-muted text-pretty">
                We map and install a structured 90-day onboarding sprint inside
                your delivery process—aligning executive sponsors around early
                measurable wins by day 30.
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
                Installed in your workflow
              </span>
              <span className="font-label text-label-md text-light-on-surface-muted">
                Onboarding
              </span>
            </footer>
          </article>

          {/* Bento Card 3: Systematic Referral & Review Engine (5 cols) */}
          <article
            data-component-id="card-bento-narrow"
            data-component-type="card"
            data-component-variant="action"
            className="lg:col-span-5 h-full rounded-lg bg-light-surface-subtle border border-light-outline p-gutter-lg md:p-gutter-xl flex flex-col justify-between gap-gutter-lg"
          >
            <header className="flex flex-col gap-gutter-xs">
              <h4 className="font-headline text-title-lg text-light-on-surface">
                Systematic Referral &amp; Review Engine
              </h4>
              <p className="font-body text-body-md text-light-on-surface-muted text-pretty">
                We build and embed timed advocacy workflows into your client
                milestones—so your team captures warm referrals, testimonials,
                and verified reviews by design.
              </p>
            </header>

            <div className="rounded-md bg-light-surface border border-light-outline p-gutter-md flex items-center justify-between gap-gutter-md">
              <div className="flex flex-col gap-gutter-xs">
                <span className="font-label text-label-sm text-light-on-surface-muted">
                  Installed Milestone Trigger
                </span>
                <span className="font-mono text-title-lg font-bold text-light-primary">
                  Advocacy on autopilot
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
                Built around client wins
              </span>
              <span className="font-label text-label-md text-light-on-surface-muted">
                Advocacy
              </span>
            </footer>
          </article>

          {/* Bento Card 4: Account De-Escalation Protocol (7 cols) */}
          <article
            data-component-id="card-bento-wide"
            data-component-type="card"
            data-component-variant="elevated"
            className="lg:col-span-7 h-full rounded-lg bg-light-surface border border-light-outline p-gutter-lg md:p-gutter-xl flex flex-col justify-between gap-gutter-lg"
          >
            <header className="flex flex-col gap-gutter-xs">
              <div className="flex flex-wrap items-center justify-between gap-gutter-sm">
                <h4 className="font-headline text-title-lg text-light-on-surface">
                  Account De-Escalation Protocol
                </h4>
                <span className="font-mono text-mono-md text-light-primary shrink-0">
                  14-day save sprint
                </span>
              </div>
              <p className="font-body text-body-md text-light-on-surface-muted text-pretty">
                We install a calm, repeatable save-sprint workflow for tense
                accounts—custom-built around your agency&apos;s retainers so
                reps resolve scope or results pushback without improvising.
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

          {/* Bento Card 5: Management Escalation Architecture (5 cols) */}
          <article
            data-component-id="card-bento-narrow"
            data-component-type="card"
            data-component-variant="action"
            className="lg:col-span-5 h-full rounded-lg bg-light-surface-subtle border border-light-outline p-gutter-lg md:p-gutter-xl flex flex-col justify-between gap-gutter-lg"
          >
            <header className="flex flex-col gap-gutter-xs">
              <h4 className="font-headline text-title-lg text-light-on-surface">
                Management Escalation Architecture
              </h4>
              <p className="font-body text-body-md text-light-on-surface-muted text-pretty">
                We configure clear red-flag triggers and executive handoff
                briefs directly inside your team&apos;s tools—so leadership
                steps in early with full context.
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
                  Two missed check-ins or silent sponsor alerts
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
                  48-hour executive rescue brief configured for leadership
                </span>
              </li>
            </ul>

            <footer className="pt-gutter-sm border-t border-light-outline flex items-center justify-between">
              <span className="font-mono text-mono-md text-light-primary">
                Proactive founder visibility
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
                <h4 className="font-headline text-title-lg text-light-on-surface">
                  Account Health Scorecard
                </h4>
                <span className="font-mono text-mono-md text-light-primary shrink-0">
                  90-sec weekly pulse
                </span>
              </div>
              <p className="font-body text-body-md text-light-on-surface-muted text-pretty">
                We implement a standardized scoring system across your customer
                success team—tracking delivery velocity, perceived ROI, and
                executive sponsor depth so nothing lives only in a rep&apos;s
                head.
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
      </div>

      {/* Closing Statement & CTA */}
      <div className="max-w-2xl mx-auto text-center flex flex-col items-center gap-gutter-md pt-gutter-sm">
        <p className="font-headline font-bold text-title-lg text-light-on-surface text-balance">
          No generic templates. No theoretical advice. Just customer success
          systems built around your agency, your team, and your clients.
        </p>

        <div className="flex flex-col items-center gap-gutter-sm pt-gutter-xs">
          <a
            href="#audit"
            onClick={(e) => {
              e.preventDefault();
              onBookAuditClick();
            }}
            className="inline-flex items-center justify-center gap-gutter-sm rounded-full bg-light-primary text-light-on-primary px-gutter-xl py-3.5 font-label text-label-lg hover:bg-light-primary-hover transition-colors duration-state-change ease-state-change whitespace-nowrap focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary"
          >
            <span>Book Your Free Retention Audit</span>
          </a>

          <p className="font-body text-body-sm text-light-on-surface-muted text-pretty">
            Let&apos;s identify which systems could have the biggest impact on
            your agency&apos;s client LTV.
          </p>
        </div>
      </div>
    </section>
  );
}
