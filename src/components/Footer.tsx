import { BrandLogo } from './BrandLogo';

export function Footer() {
  return (
    <footer className="border-t border-light-outline bg-light-surface-subtle py-gutter-xl">
      <div className="max-w-7xl mx-auto px-page-margin md:px-gutter-xl flex flex-col sm:flex-row items-center justify-between gap-gutter-lg">
        <div className="flex items-center gap-gutter-md">
          <BrandLogo className="h-10 md:h-11 w-auto object-contain" />
          <span className="font-body text-body-sm text-light-on-surface-muted">
            © 2026 keeptheclient.co
          </span>
        </div>

        <nav
          aria-label="Footer navigation"
          className="flex flex-wrap items-center gap-gutter-lg"
        >
          <a
            href="#playbooks"
            className="font-label text-label-md text-light-on-surface-muted hover:text-light-on-surface transition-colors duration-state-change ease-state-change whitespace-nowrap"
          >
            Habits
          </a>
          <a
            href="#simulator"
            className="font-label text-label-md text-light-on-surface-muted hover:text-light-on-surface transition-colors duration-state-change ease-state-change whitespace-nowrap"
          >
            LTV Simulator
          </a>
          <a
            href="#roles"
            className="font-label text-label-md text-light-on-surface-muted hover:text-light-on-surface transition-colors duration-state-change ease-state-change whitespace-nowrap"
          >
            Owners &amp; CS
          </a>
        </nav>
      </div>
    </footer>
  );
}
