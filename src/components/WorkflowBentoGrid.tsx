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
      className="bg-light-surface-subtle border-b border-light-outline py-12 md:py-14 scroll-mt-24"
    >
      <div className="max-w-7xl mx-auto px-page-margin md:px-gutter-xl flex flex-col gap-gutter-xl">
      {/* Signature Offer Header */}
      <div className="max-w-3xl mx-auto text-center flex flex-col items-center gap-gutter-sm">
        <span className="font-label text-label-md tracking-[0.06em] uppercase text-light-on-surface-muted">
          OUR SIGNATURE OFFER
        </span>

        <h2 className="font-display text-headline-lg-mobile md:text-[42px] md:leading-[48px] tracking-[-0.9px] font-extrabold text-light-primary text-balance">
          The After The Sale Install™
        </h2>

        <p className="font-headline text-title-lg text-light-on-surface text-balance">
          A complete customer success operation, built inside your agency.
        </p>

        <p className="font-body text-body-lg text-light-on-surface-muted text-pretty max-w-2xl">
          We work directly with you and your team to improve how your clients
          are onboarded, managed, retained, and grown.
        </p>

        <p className="font-body text-body-lg text-light-on-surface-muted text-pretty max-w-2xl">
          We build the processes, create the resources, train your team, and help
          them put everything into practice.
        </p>
      </div>

      {/* Deliverables Subheading + 3x2 Uniform Grid */}
      <div className="flex flex-col gap-gutter-lg">
        <h3 className="font-headline text-title-lg md:text-[24px] md:leading-[32px] text-light-on-surface text-center">
          What&apos;s Included in Your Install
        </h3>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-gutter-lg items-stretch">
          {/* 01. Customer Journey */}
          <article className="h-full rounded-lg bg-light-surface border border-light-outline shadow-[0_2px_10px_-4px_rgba(17,24,39,0.06)] p-gutter-lg flex flex-col justify-between gap-gutter-md">
            <div className="flex flex-col gap-gutter-sm">
              <div className="flex items-center justify-between gap-gutter-sm">
                <span className="font-display text-label-lg font-bold text-light-primary tabular-nums">
                  01
                </span>
                <span
                  className="w-8 h-8 rounded-sm bg-light-primary-tint text-light-primary inline-flex items-center justify-center shrink-0"
                  aria-hidden="true"
                >
                  <span className="material-symbols-outlined text-[18px]">
                    route
                  </span>
                </span>
              </div>

              <h4 className="font-headline text-title-lg text-light-on-surface">
                Customer Journey
              </h4>

              <p className="font-body text-body-sm text-light-on-surface-muted text-pretty">
                Build a step-by-step process for managing every client from the
                day they sign to the day they renew. Your team knows what to do
                at each stage, and your clients know what to expect.
              </p>
            </div>

            <div className="rounded-md bg-light-surface-subtle border border-light-outline p-3 flex items-center justify-between gap-1 text-label-sm">
              <span className="font-label text-light-on-surface">Onboard</span>
              <span
                className="material-symbols-outlined text-[14px] text-light-on-surface-muted"
                aria-hidden="true"
              >
                arrow_forward
              </span>
              <span className="font-label text-light-primary">Early Win</span>
              <span
                className="material-symbols-outlined text-[14px] text-light-on-surface-muted"
                aria-hidden="true"
              >
                arrow_forward
              </span>
              <span className="font-label text-light-on-surface">Check-In</span>
              <span
                className="material-symbols-outlined text-[14px] text-light-on-surface-muted"
                aria-hidden="true"
              >
                arrow_forward
              </span>
              <span className="font-label text-light-primary">Renew</span>
            </div>
          </article>

          {/* 02. Doubt Busting */}
          <article className="h-full rounded-lg bg-light-surface border border-light-outline shadow-[0_2px_10px_-4px_rgba(17,24,39,0.06)] p-gutter-lg flex flex-col justify-between gap-gutter-md">
            <div className="flex flex-col gap-gutter-sm">
              <div className="flex items-center justify-between gap-gutter-sm">
                <span className="font-display text-label-lg font-bold text-light-primary tabular-nums">
                  02
                </span>
                <span
                  className="w-8 h-8 rounded-sm bg-light-primary-tint text-light-primary inline-flex items-center justify-center shrink-0"
                  aria-hidden="true"
                >
                  <span className="material-symbols-outlined text-[18px]">
                    verified_user
                  </span>
                </span>
              </div>

              <h4 className="font-headline text-title-lg text-light-on-surface">
                Doubt Busting
              </h4>

              <p className="font-body text-body-sm text-light-on-surface-muted text-pretty">
                Clients often start having doubts long before they tell you
                they&apos;re unhappy. We give your team a process for
                identifying and addressing those doubts before they turn into
                cancellations.
              </p>
            </div>

            <div className="rounded-md bg-light-surface-subtle border border-light-outline p-2.5 grid grid-cols-3 gap-1.5">
              {DE_ESCALATION_STEPS.map((item, idx) => {
                const shortTitles = ['Align', 'Reset', 'Re-anchor'];
                return (
                  <button
                    key={item.step}
                    type="button"
                    onClick={() => onSelectStep(item)}
                    className="rounded-sm bg-light-surface border border-light-outline px-2 py-1.5 text-center cursor-pointer transition-colors hover:border-light-primary focus-visible:outline focus-visible:outline-2 focus-visible:outline-light-primary"
                  >
                    <span
                      className={`font-label text-label-sm block ${
                        item.highlighted
                          ? 'text-light-primary'
                          : 'text-light-on-surface'
                      }`}
                    >
                      {shortTitles[idx] ?? item.title}
                    </span>
                  </button>
                );
              })}
            </div>
          </article>

          {/* 03. Client Risk Reviews */}
          <article className="h-full rounded-lg bg-light-surface border border-light-outline shadow-[0_2px_10px_-4px_rgba(17,24,39,0.06)] p-gutter-lg flex flex-col justify-between gap-gutter-md">
            <div className="flex flex-col gap-gutter-sm">
              <div className="flex items-center justify-between gap-gutter-sm">
                <span className="font-display text-label-lg font-bold text-light-primary tabular-nums">
                  03
                </span>
                <span
                  className="w-8 h-8 rounded-sm bg-light-primary-tint text-light-primary inline-flex items-center justify-center shrink-0"
                  aria-hidden="true"
                >
                  <span className="material-symbols-outlined text-[18px]">
                    monitoring
                  </span>
                </span>
              </div>

              <h4 className="font-headline text-title-lg text-light-on-surface">
                Client Risk Reviews
              </h4>

              <p className="font-body text-body-sm text-light-on-surface-muted text-pretty">
                We set up a simple review your account managers can run using
                their client conversations and account notes. Your team knows
                which clients need attention, what to do next, and who&apos;s
                following up.
              </p>
            </div>

            <div className="rounded-md bg-light-surface-subtle border border-light-outline p-2.5 flex flex-col gap-1.5">
              <div className="flex items-center justify-between px-1.5 pb-1 border-b border-light-outline/70">
                <span className="font-label text-[11px] uppercase tracking-[0.04em] text-light-on-surface-muted">
                  Example account review
                </span>
              </div>

              {SAMPLE_ACCOUNTS.map((account) => {
                const dotClass =
                  account.tier === 'healthy'
                    ? 'bg-light-primary'
                    : account.tier === 'watch'
                      ? 'bg-light-on-surface-muted'
                      : 'bg-light-on-surface';
                const statusText =
                  account.tier === 'healthy'
                    ? 'Healthy'
                    : account.tier === 'watch'
                      ? 'Watch'
                      : 'At Risk';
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
                    className="w-full text-left flex items-center justify-between gap-2 px-1.5 py-1 rounded-sm cursor-pointer hover:bg-light-surface-muted/60 transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-light-primary"
                  >
                    <div className="flex items-center gap-2 min-w-0">
                      <span
                        className={`inline-block w-2 h-2 rounded-full shrink-0 ${dotClass}`}
                        aria-hidden="true"
                      />
                      <span className="font-label text-label-sm text-light-on-surface truncate">
                        {account.name}
                      </span>
                    </div>
                    <span
                      className={`rounded-full px-2 py-0.5 font-label text-[11px] whitespace-nowrap shrink-0 ${badgeClass}`}
                    >
                      {statusText}
                    </span>
                  </button>
                );
              })}
            </div>
          </article>

          {/* 04. Upsells & Account Expansion */}
          <article className="h-full rounded-lg bg-light-surface border border-light-outline shadow-[0_2px_10px_-4px_rgba(17,24,39,0.06)] p-gutter-lg flex flex-col justify-between gap-gutter-md">
            <div className="flex flex-col gap-gutter-sm">
              <div className="flex items-center justify-between gap-gutter-sm">
                <span className="font-display text-label-lg font-bold text-light-primary tabular-nums">
                  04
                </span>
                <span
                  className="w-8 h-8 rounded-sm bg-light-primary-tint text-light-primary inline-flex items-center justify-center shrink-0"
                  aria-hidden="true"
                >
                  <span className="material-symbols-outlined text-[18px]">
                    trending_up
                  </span>
                </span>
              </div>

              <h4 className="font-headline text-title-lg text-light-on-surface">
                Upsells &amp; Account Expansion
              </h4>

              <p className="font-body text-body-sm text-light-on-surface-muted text-pretty">
                Give your team a process for identifying upsell opportunities,
                knowing when to pitch them, and closing more business with the
                clients you already have.
              </p>
            </div>

            <div className="rounded-md bg-light-surface-subtle border border-light-outline p-3 flex items-center justify-between gap-gutter-sm">
              <div className="flex flex-col gap-0.5">
                <span className="font-label text-label-sm text-light-on-surface-muted">
                  Core Retainer
                </span>
                <span className="font-label text-label-md text-light-primary">
                  Client Win → Next Offer
                </span>
              </div>
              <span
                className="material-symbols-outlined text-title-lg text-light-primary shrink-0"
                aria-hidden="true"
              >
                north_east
              </span>
            </div>
          </article>

          {/* 05. Client Advocacy */}
          <article className="h-full rounded-lg bg-light-surface border border-light-outline shadow-[0_2px_10px_-4px_rgba(17,24,39,0.06)] p-gutter-lg flex flex-col justify-between gap-gutter-md">
            <div className="flex flex-col gap-gutter-sm">
              <div className="flex items-center justify-between gap-gutter-sm">
                <span className="font-display text-label-lg font-bold text-light-primary tabular-nums">
                  05
                </span>
                <span
                  className="w-8 h-8 rounded-sm bg-light-primary-tint text-light-primary inline-flex items-center justify-center shrink-0"
                  aria-hidden="true"
                >
                  <span className="material-symbols-outlined text-[18px]">
                    reviews
                  </span>
                </span>
              </div>

              <h4 className="font-headline text-title-lg text-light-on-surface">
                Client Advocacy
              </h4>

              <p className="font-body text-body-sm text-light-on-surface-muted text-pretty">
                Build a process for knowing when to ask clients for referrals,
                reviews, and testimonials instead of waiting for them to come in
                organically.
              </p>
            </div>

            <div className="rounded-md bg-light-surface-subtle border border-light-outline p-3 flex items-center justify-between gap-2">
              {['Referrals', 'Reviews', 'Testimonials'].map((label) => (
                <div
                  key={label}
                  className="flex items-center gap-1 min-w-0"
                >
                  <span
                    className="material-symbols-outlined text-[15px] text-light-primary shrink-0"
                    aria-hidden="true"
                  >
                    check_circle
                  </span>
                  <span className="font-label text-label-sm text-light-on-surface truncate">
                    {label}
                  </span>
                </div>
              ))}
            </div>
          </article>

          {/* 06. Customer Success Team Enablement */}
          <article className="h-full rounded-lg bg-light-surface border border-light-outline shadow-[0_2px_10px_-4px_rgba(17,24,39,0.06)] p-gutter-lg flex flex-col justify-between gap-gutter-md">
            <div className="flex flex-col gap-gutter-sm">
              <div className="flex items-center justify-between gap-gutter-sm">
                <span className="font-display text-label-lg font-bold text-light-primary tabular-nums">
                  06
                </span>
                <span
                  className="w-8 h-8 rounded-sm bg-light-primary-tint text-light-primary inline-flex items-center justify-center shrink-0"
                  aria-hidden="true"
                >
                  <span className="material-symbols-outlined text-[18px]">
                    groups
                  </span>
                </span>
              </div>

              <h4 className="font-headline text-title-lg text-light-on-surface">
                Customer Success Team Training
              </h4>

              <p className="font-body text-body-sm text-light-on-surface-muted text-pretty">
                Train your team on how to manage difficult client conversations,
                handle cancellation requests, identify opportunities, and run
                the systems we build together.
              </p>
            </div>

            <div className="rounded-md bg-light-surface-subtle border border-light-outline p-2.5 grid grid-cols-2 gap-1.5">
              {['Training', 'Scripts', 'Tools', 'Processes'].map((item) => (
                <div
                  key={item}
                  className="rounded-sm bg-light-surface border border-light-outline px-2.5 py-1 text-center"
                >
                  <span className="font-label text-label-sm text-light-on-surface">
                    {item}
                  </span>
                </div>
              ))}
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
            className="inline-flex items-center justify-center gap-gutter-sm rounded-full bg-light-primary text-light-on-primary px-gutter-xl py-3.5 font-label text-label-lg hover:bg-light-primary-hover transition-colors whitespace-nowrap focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary"
          >
            <span>Book Your Free Retention Audit</span>
          </a>

          <p className="font-body text-body-sm text-light-on-surface-muted text-pretty">
            Let&apos;s identify which systems could have the biggest impact on
            your agency&apos;s client LTV.
          </p>
        </div>
      </div>
      </div>
    </section>
  );
}
