import { useRef } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import { STUDIO_IMAGES } from '../config/media';
import { FadeReveal, ParallaxFrame } from './Reveal';
import { useMobileScrollTint } from '../hooks/useMobileScrollTint';

interface FinalCtaBannerProps {
  headline?: string;
  subtext?: string;
  ctaLabel?: string;
  image?: string;
}

export function FinalCtaBanner({
  headline = 'Your vision deserves to be built beautifully.',
  subtext = 'Begin a private conversation with our architectural and development team.',
  ctaLabel = 'Start Your Project',
  image = STUDIO_IMAGES.twilightPavilion,
}: FinalCtaBannerProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const mobileTinted = useMobileScrollTint(sectionRef, true, 2000);

  return (
    <section
      ref={sectionRef}
      data-mobile-tinted={mobileTinted ? 'true' : 'false'}
      className="mer-photo-frame relative overflow-hidden bg-[#1D1B1A] text-white"
    >
      <div className="absolute inset-0">
        <ParallaxFrame className="h-full w-full" offset={24}>
          <img
            src={image}
            alt="MER by Jamoka twilight architectural villa elevation"
            referrerPolicy="no-referrer"
            loading="lazy"
            className="mer-photo-img h-full w-full object-cover"
          />
        </ParallaxFrame>
        <div
          aria-hidden="true"
          className="mer-photo-tint absolute inset-0 bg-[#742A3A]/35 mix-blend-color"
        />
        <div
          aria-hidden="true"
          className="mer-photo-tint absolute inset-0 bg-[#742A3A]/20 mix-blend-multiply"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-[#191716]/85 via-[#191716]/55 to-[#191716]/45"
        />
      </div>

      <div className="relative z-10 mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12 py-28 sm:py-36 lg:py-44">
        <FadeReveal className="max-w-2xl">
          <p className="text-xs font-medium tracking-[0.2em] uppercase text-[#E8E4DD]/85">
            Private Commissions
          </p>
          <h2 className="mt-5 font-serif text-[clamp(2.25rem,4.6vw,4rem)] font-light leading-[1.08] text-white">
            {headline}
          </h2>
          <p className="mt-5 max-w-lg text-base font-light leading-relaxed text-[#E8E4DD]/90">
            {subtext}
          </p>
          <div className="mt-10">
            <Link
              to="/contact"
              className="inline-flex min-h-[48px] items-center gap-3 bg-[#742A3A] px-8 py-3.5 text-xs font-medium tracking-[0.16em] uppercase text-white transition-colors duration-200 hover:bg-[#5B1F2C] whitespace-nowrap"
            >
              <span>{ctaLabel}</span>
              <ArrowUpRight className="h-4 w-4" />
            </Link>
          </div>
        </FadeReveal>
      </div>
    </section>
  );
}
