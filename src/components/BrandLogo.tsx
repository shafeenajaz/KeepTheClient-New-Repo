import { useState } from 'react';
import { BRAND_LOGO_URL } from '../data/retentionData';

interface BrandLogoProps {
  className?: string;
}

export function BrandLogo({ className = 'h-11 sm:h-12 md:h-14 w-auto object-contain' }: BrandLogoProps) {
  const [imgFailed, setImgFailed] = useState(false);

  if (imgFailed) {
    return (
      <span className="font-display text-title-lg font-extrabold tracking-tight text-light-on-surface whitespace-nowrap">
        keeptheclient<span className="text-light-primary">.co</span>
      </span>
    );
  }

  return (
    <img
      src={BRAND_LOGO_URL}
      alt="keeptheclient.co"
      referrerPolicy="no-referrer"
      onError={() => setImgFailed(true)}
      className={className}
    />
  );
}
