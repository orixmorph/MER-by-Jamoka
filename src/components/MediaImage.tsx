import { useRef, useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { BrandLogo } from './BrandLogo';
import { useMobileScrollTint } from '../hooks/useMobileScrollTint';

interface MediaImageProps {
  src: string;
  alt: string;
  className?: string;
  imgClassName?: string;
  priority?: boolean;
  reveal?: boolean;
  hoverZoom?: boolean;
  aspectClassName?: string;
  burgundyTint?: boolean;
}

export function MediaImage({
  src,
  alt,
  className = '',
  imgClassName = '',
  priority = false,
  reveal = true,
  hoverZoom = false,
  aspectClassName = '',
  burgundyTint = true,
}: MediaImageProps) {
  const frameRef = useRef<HTMLDivElement>(null);
  const [failed, setFailed] = useState(false);
  const [loaded, setLoaded] = useState(false);
  const prefersReduced = useReducedMotion();
  const mobileTinted = useMobileScrollTint(frameRef, burgundyTint, 2000);

  const shouldReveal = reveal && !prefersReduced;

  return (
    <motion.div
      ref={frameRef}
      data-mobile-tinted={mobileTinted ? 'true' : 'false'}
      initial={shouldReveal ? { clipPath: 'inset(6% 0% 0% 0%)', opacity: 0.7 } : false}
      whileInView={shouldReveal ? { clipPath: 'inset(0% 0% 0% 0%)', opacity: 1 } : undefined}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
      className={`mer-photo-frame relative overflow-hidden bg-[#1F1C1B] ${aspectClassName} ${className}`}
    >
      {!failed ? (
        <>
          <img
            src={src}
            alt={alt}
            referrerPolicy="no-referrer"
            loading={priority ? 'eager' : 'lazy'}
            decoding={priority ? 'sync' : 'async'}
            onLoad={() => setLoaded(true)}
            onError={() => setFailed(true)}
            className={`h-full w-full object-cover transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] ${
              burgundyTint ? 'mer-photo-img' : ''
            } ${hoverZoom ? 'group-hover:scale-[1.04]' : ''} ${
              loaded ? 'opacity-100' : 'opacity-0'
            } transition-opacity duration-500 ${imgClassName}`}
          />
          {burgundyTint && (
            <>
              <div
                aria-hidden="true"
                className="mer-photo-tint absolute inset-0 bg-[#742A3A]/35 mix-blend-color"
              />
              <div
                aria-hidden="true"
                className="mer-photo-tint absolute inset-0 bg-[#742A3A]/20 mix-blend-multiply"
              />
            </>
          )}
        </>
      ) : (
        <div className="flex h-full w-full flex-col items-center justify-center bg-gradient-to-br from-[#231C1E] to-[#171514] p-8 text-center">
          <BrandLogo className="h-10 w-auto object-contain opacity-80" />
          <span className="mt-3 max-w-xs text-xs text-[#B8B1A9]">{alt}</span>
        </div>
      )}
    </motion.div>
  );
}
