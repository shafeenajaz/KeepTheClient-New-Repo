import { BrandLogo } from './BrandLogo';

interface HeaderProps {
  onBookAuditClick: () => void;
}

export function Header({ onBookAuditClick }: HeaderProps) {
  return (
    <header className="sticky top-0 z-30 bg-light-surface border-b border-light-outline">
      <div className="max-w-7xl mx-auto px-page-margin md:px-gutter-xl h-24 flex items-center justify-between gap-gutter-md">
        <a
          href="#top"
          className="flex items-center shrink-0 focus-visible:outline focus-visible:outline-2 focus-visible:outline-light-primary rounded-sm"
        >
          <BrandLogo className="h-11 sm:h-12 md:h-14 w-auto object-contain" />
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
            className="inline-flex items-center justify-center rounded-full bg-light-primary text-light-on-primary px-gutter-md sm:px-gutter-lg py-2.5 font-label text-label-lg hover:bg-light-primary-hover transition-colors duration-state-change ease-state-change whitespace-nowrap shrink-0 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary"
          >
            <span className="font-label text-label-lg">Book audit</span>
          </a>
        </div>
      </div>
    </header>
  );
}
