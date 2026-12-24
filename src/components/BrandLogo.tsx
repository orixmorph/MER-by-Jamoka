import { useState } from 'react';
import { BRAND_LOGO_URL } from '../config/media';

interface BrandLogoProps {
  className?: string;
  fallbackClassName?: string;
  priority?: boolean;
}

export function BrandLogo({
  className = 'h-9 sm:h-10 w-auto object-contain',
  fallbackClassName = 'font-serif text-lg sm:text-xl font-medium tracking-[0.2em] text-[#F7F5F2] whitespace-nowrap',
  priority = false,
}: BrandLogoProps) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return <span className={fallbackClassName}>MER BY JAMOKA</span>;
  }

  return (
    <img
      src={BRAND_LOGO_URL}
      alt="MER by Jamoka"
      referrerPolicy="no-referrer"
      loading={priority ? 'eager' : 'lazy'}
      decoding={priority ? 'sync' : 'async'}
      onError={() => setFailed(true)}
      className={`select-none ${className}`}
    />
  );
}
