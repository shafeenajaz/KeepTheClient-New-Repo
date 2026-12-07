import { BrandLogo } from './BrandLogo';

export function Footer() {
  return (
    <footer className="border-t border-light-outline bg-light-surface-subtle py-8 md:py-10">
      <div className="max-w-7xl mx-auto px-page-margin md:px-gutter-xl flex flex-col sm:flex-row items-center justify-between gap-gutter-md">
        <BrandLogo className="h-12 md:h-14 w-auto object-contain" />
        <span className="font-body text-body-sm text-light-on-surface-muted">
          © 2026 keeptheclient.co
        </span>
      </div>
    </footer>
  );
}
