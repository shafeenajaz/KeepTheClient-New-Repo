import { LtvSimulator } from './LtvSimulator';

interface HeroSectionProps {
  clients: number;
  retainer: number;
  currentLifespan: number;
  extraMonths: number;
  onClientsChange: (value: number) => void;
  onRetainerChange: (value: number) => void;
  onCurrentLifespanChange: (value: number) => void;
  onExtraMonthsChange: (value: number) => void;
  onScheduleAuditClick: () => void;
  onReadMethodClick: () => void;
}

export function HeroSection({
  clients,
  retainer,
  currentLifespan,
  extraMonths,
  onClientsChange,
  onRetainerChange,
  onCurrentLifespanChange,
  onExtraMonthsChange,
  onScheduleAuditClick,
  onReadMethodClick,
}: HeroSectionProps) {
  return (
    <section className="max-w-7xl mx-auto px-page-margin md:px-gutter-xl pt-section-sm pb-section-md md:pt-section-md md:pb-section-lg">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-center">
        {/* Hero Left Copy */}
        <div className="lg:col-span-7 flex flex-col gap-gutter-lg">
          <div>
            <span
              data-component-id="badge-status"
              data-component-type="badge"
              data-component-variant="status"
              role="status"
              className="inline-flex items-center gap-gutter-xs rounded-full bg-light-primary-tint text-light-on-primary-tint px-gutter-md py-1.5 font-label text-label-md"
            >
              <span
                className="inline-block w-2 h-2 rounded-full bg-light-primary"
                aria-hidden="true"
              />
              <span className="font-label text-label-md tracking-[0.03em]">
                FOR RETAINER-BASED AGENCIES
              </span>
            </span>
          </div>

          <h1
            data-component-id="typography-display"
            data-component-type="typography"
            data-component-variant="display"
            className="font-display text-[28px] leading-[34px] sm:text-[36px] sm:leading-[42px] md:text-[40px] md:leading-[46px] lg:text-[36px] lg:leading-[44px] xl:text-[44px] xl:leading-[50px] font-extrabold tracking-[-0.8px] xl:tracking-[-1.1px] text-light-on-surface"
          >
            Keep Clients Longer.
            <br className="hidden sm:inline" /> Make More From Every Client.
            <br className="hidden sm:inline" /> Scale With Less Churn.
          </h1>

          <p
            data-component-id="typography-body"
            data-component-type="typography"
            data-component-variant="body"
            className="font-body text-body-lg text-light-on-surface-muted max-w-prose text-pretty"
          >
            We help agency owners increase client lifetime value by installing
            proven customer success systems that reduce churn, unlock expansion
            revenue, and turn short-term retainers into long-term partnerships.
          </p>

          <div className="flex flex-wrap items-center gap-gutter-md pt-gutter-xs">
            <a
              href="#audit"
              onClick={(e) => {
                e.preventDefault();
                onScheduleAuditClick();
              }}
              data-component-id="button-primary"
              data-component-type="button"
              data-component-variant="primary"
              className="inline-flex items-center justify-center gap-gutter-sm rounded-full bg-light-primary text-light-on-primary px-gutter-lg py-3.5 font-label text-label-lg hover:bg-light-primary-hover transition-colors duration-state-change ease-state-change whitespace-nowrap focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary"
            >
              <span
                className="material-symbols-outlined text-title-lg"
                aria-hidden="true"
              >
                trending_up
              </span>
              <span className="font-label text-label-lg">
                Schedule retention audit
              </span>
            </a>

            <a
              href="#playbooks"
              onClick={(e) => {
                e.preventDefault();
                onReadMethodClick();
              }}
              data-component-id="button-secondary"
              data-component-type="button"
              data-component-variant="secondary"
              className="inline-flex items-center justify-center rounded-full bg-light-surface text-light-on-surface border border-light-outline px-gutter-lg py-3.5 font-label text-label-lg hover:bg-light-surface-subtle transition-colors duration-state-change ease-state-change whitespace-nowrap focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary"
            >
              <span className="font-label text-label-lg">
                Read the 3-step method
              </span>
            </a>
          </div>
        </div>

        {/* Hero Right: Interactive LTV Impact Simulator */}
        <div id="simulator" className="lg:col-span-5 scroll-mt-28">
          <LtvSimulator
            clients={clients}
            retainer={retainer}
            currentLifespan={currentLifespan}
            extraMonths={extraMonths}
            onClientsChange={onClientsChange}
            onRetainerChange={onRetainerChange}
            onCurrentLifespanChange={onCurrentLifespanChange}
            onExtraMonthsChange={onExtraMonthsChange}
            onBookAuditClick={onScheduleAuditClick}
          />
        </div>
      </div>
    </section>
  );
}
