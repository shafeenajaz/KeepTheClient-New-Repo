import { BrandLogo } from './BrandLogo';

export function Footer() {
  return (
    <footer className="border-t border-light-outline bg-light-surface-subtle py-8 md:py-10">
      <div className="max-w-7xl mx-auto px-page-margin md:px-gutter-xl flex flex-col md:flex-row items-center justify-between gap-gutter-lg">
        <div className="flex items-center gap-gutter-md">
          <BrandLogo className="h-9 md:h-10 w-auto object-contain" />
          <span className="font-body text-body-sm text-light-on-surface-muted">
            © 2026 keeptheclient.co
          </span>
        </div>

        <nav
          aria-label="Footer navigation"
          className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2"
        >
          <a
            href="#simulator"
            className="font-label text-label-md text-light-on-surface-muted hover:text-light-on-surface transition-colors whitespace-nowrap"
          >
            LTV Calculator
          </a>
          <a
            href="#results"
            className="font-label text-label-md text-light-on-surface-muted hover:text-light-on-surface transition-colors whitespace-nowrap"
          >
            Results
          </a>
          <a
            href="#playbooks"
            className="font-label text-label-md text-light-on-surface-muted hover:text-light-on-surface transition-colors whitespace-nowrap"
          >
            The Install
          </a>
          <a
            href="#process"
            className="font-label text-label-md text-light-on-surface-muted hover:text-light-on-surface transition-colors whitespace-nowrap"
          >
            How It Works
          </a>
          <a
            href="#founder"
            className="font-label text-label-md text-light-on-surface-muted hover:text-light-on-surface transition-colors whitespace-nowrap"
          >
            Founder
          </a>
          <a
            href="#faq"
            className="font-label text-label-md text-light-on-surface-muted hover:text-light-on-surface transition-colors whitespace-nowrap"
          >
            FAQ
          </a>
        </nav>
      </div>
    </footer>
  );
}
