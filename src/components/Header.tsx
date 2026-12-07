import { BrandLogo } from './BrandLogo';

interface HeaderProps {
  onBookAuditClick: () => void;
}

export function Header({ onBookAuditClick }: HeaderProps) {
  return (
    <header className="sticky top-0 z-30 bg-light-surface/95 backdrop-blur-sm border-b border-light-outline">
      <div className="max-w-7xl mx-auto px-page-margin md:px-gutter-xl h-20 md:h-24 flex items-center justify-between gap-gutter-sm sm:gap-gutter-md">
        <a
          href="#top"
          className="flex items-center shrink-0 focus-visible:outline focus-visible:outline-2 focus-visible:outline-light-primary rounded-sm"
        >
          <BrandLogo className="h-[52px] sm:h-16 md:h-[74px] max-w-[52vw] sm:max-w-none w-auto object-contain" />
        </a>

        <div className="flex items-center shrink-0">
          <a
            href="#audit"
            onClick={(e) => {
              e.preventDefault();
              onBookAuditClick();
            }}
            data-component-id="button-nav"
            data-component-type="button"
            data-component-variant="primary"
            className="inline-flex items-center justify-center rounded-full bg-light-primary text-light-on-primary px-gutter-md sm:px-gutter-lg py-2.5 font-label text-label-md sm:text-label-lg hover:bg-light-primary-hover transition-colors whitespace-nowrap shrink-0 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary"
          >
            <span className="sm:hidden">Book Free Audit</span>
            <span className="hidden sm:inline">
              Book Your Free Retention Audit
            </span>
          </a>
        </div>
      </div>
    </header>
  );
}
