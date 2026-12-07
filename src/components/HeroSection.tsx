interface HeroSectionProps {
  onScheduleAuditClick: () => void;
  onOpenCalculatorClick: () => void;
}

export function HeroSection({
  onScheduleAuditClick,
  onOpenCalculatorClick,
}: HeroSectionProps) {
  return (
    <section className="bg-light-surface">
      <div className="max-w-7xl mx-auto px-page-margin md:px-gutter-xl py-12 md:py-20">
        <div className="max-w-4xl mx-auto flex flex-col items-center text-center gap-gutter-lg">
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
            className="font-display text-[30px] leading-[36px] sm:text-[40px] sm:leading-[46px] md:text-[48px] md:leading-[54px] lg:text-[54px] lg:leading-[60px] font-extrabold tracking-[-0.9px] md:tracking-[-1.3px] text-light-on-surface"
          >
            Keep Clients Longer.
            <br className="hidden sm:inline" /> Make More From Every Client.
            <br className="hidden sm:inline" /> Scale With Less Churn.
          </h1>

          <p
            data-component-id="typography-body"
            data-component-type="typography"
            data-component-variant="body"
            className="font-body text-body-lg text-light-on-surface-muted max-w-2xl text-pretty"
          >
            We build and install customer success systems inside your agency so
            your team can retain clients, generate upsells, and bring in
            referrals without you having to manage every client relationship.
          </p>

          <div className="flex flex-wrap items-center justify-center gap-gutter-md pt-gutter-xs">
            <a
              href="#audit"
              onClick={(e) => {
                e.preventDefault();
                onScheduleAuditClick();
              }}
              data-component-id="button-primary"
              data-component-type="button"
              data-component-variant="primary"
              className="inline-flex items-center justify-center gap-gutter-sm rounded-full bg-light-primary text-light-on-primary px-gutter-lg py-3.5 font-label text-label-lg hover:bg-light-primary-hover transition-colors whitespace-nowrap focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary"
            >
              <span
                className="material-symbols-outlined text-title-lg"
                aria-hidden="true"
              >
                trending_up
              </span>
              <span className="font-label text-label-lg">
                Book Your Free Retention Audit
              </span>
            </a>

            <button
              type="button"
              onClick={onOpenCalculatorClick}
              data-component-id="button-secondary"
              data-component-type="button"
              data-component-variant="secondary"
              className="inline-flex items-center justify-center rounded-full bg-light-surface text-light-on-surface border border-light-outline px-gutter-lg py-3.5 font-label text-label-lg hover:bg-light-surface-subtle transition-colors whitespace-nowrap cursor-pointer focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary"
            >
              <span className="font-label text-label-lg">
                Try the LTV calculator
              </span>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
