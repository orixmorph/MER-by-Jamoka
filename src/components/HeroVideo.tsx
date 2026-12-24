import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion, useReducedMotion } from 'framer-motion';
import { ArrowDown, Pause, Play } from 'lucide-react';
import { HERO_VIDEO_CONFIG } from '../config/media';

interface HeroVideoProps {
  onExploreClick?: () => void;
}

export function HeroVideo({ onExploreClick }: HeroVideoProps) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const prefersReduced = useReducedMotion();
  const [videoFailed, setVideoFailed] = useState(false);
  const [isPlaying, setIsPlaying] = useState(true);
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia('(max-width: 767px)');
    const update = () => setIsMobile(mq.matches);
    update();
    mq.addEventListener('change', update);
    return () => mq.removeEventListener('change', update);
  }, []);

  useEffect(() => {
    const el = videoRef.current;
    if (!el || videoFailed) return;

    if (prefersReduced) {
      el.pause();
      setIsPlaying(false);
      return;
    }

    const playPromise = el.play();
    if (playPromise && typeof playPromise.catch === 'function') {
      playPromise
        .then(() => setIsPlaying(true))
        .catch(() => {
          // Graceful fallback if autoplay is blocked by browser policy
          setIsPlaying(false);
        });
    }
  }, [prefersReduced, isMobile, videoFailed]);

  const togglePlayback = () => {
    const el = videoRef.current;
    if (!el) return;
    if (el.paused) {
      el.play()
        .then(() => setIsPlaying(true))
        .catch(() => setVideoFailed(true));
    } else {
      el.pause();
      setIsPlaying(false);
    }
  };

  const activeVideoSrc = isMobile
    ? HERO_VIDEO_CONFIG.mobileSrc
    : HERO_VIDEO_CONFIG.desktopSrc;

  return (
    <section
      aria-label="MER by Jamoka Hero"
      className="relative flex min-h-[100svh] w-full items-end overflow-hidden bg-[#1D1B1A] text-white"
    >
      {/* Full-viewport cinematic video layer with graceful poster fallback */}
      <div className="absolute inset-0">
        {!videoFailed ? (
          <video
            key={activeVideoSrc}
            ref={videoRef}
            autoPlay={!prefersReduced}
            muted
            loop
            playsInline
            preload="auto"
            poster={HERO_VIDEO_CONFIG.poster}
            onError={() => setVideoFailed(true)}
            className="h-full w-full object-cover"
          >
            <source src={activeVideoSrc} type="video/mp4" />
          </video>
        ) : (
          <img
            src={HERO_VIDEO_CONFIG.poster}
            alt="MER by Jamoka contemporary minimalist travertine villa exterior at golden hour"
            referrerPolicy="no-referrer"
            className="h-full w-full object-cover animate-ambient-pan"
          />
        )}

        {/* 35% black faded gradient across the hero video */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-b from-black/35 via-black/35 to-black/35"
        />

        {/* Top black gradient fading softly downward behind the centered header */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 h-36 sm:h-44 bg-gradient-to-b from-black/55 via-black/20 to-transparent"
        />

        {/* Bottom gradient seamlessly blending the hero into the Our Process section (#141211) */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 h-40 sm:h-52 bg-gradient-to-t from-[#141211] via-[#141211]/55 to-transparent"
        />
      </div>

      {/* Hero Editorial Content */}
      <div className="relative z-10 mx-auto w-full max-w-[1440px] px-5 sm:px-8 lg:px-12 pt-36 pb-20 sm:pb-24 lg:pb-28">
        <div className="max-w-3xl">
          <motion.h1
            initial={prefersReduced ? false : { opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.16, ease: [0.16, 1, 0.3, 1] }}
            className="font-serif text-[clamp(2.75rem,6vw,5.25rem)] font-light leading-[1.03] tracking-[-0.015em] text-white"
          >
            Architecture. Design. Living.
          </motion.h1>

          <motion.p
            initial={prefersReduced ? false : { opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.85, delay: 0.38, ease: [0.16, 1, 0.3, 1] }}
            className="mt-6 max-w-xl text-base sm:text-lg font-light leading-relaxed text-[#F7F5F2]/90"
          >
            Creating extraordinary homes, from the first architectural concept to the final
            detail.
          </motion.p>

          <motion.div
            initial={prefersReduced ? false : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.52, ease: [0.16, 1, 0.3, 1] }}
            className="mt-10 flex flex-col gap-3.5 sm:flex-row sm:items-center"
          >
            <button
              type="button"
              onClick={onExploreClick}
              className="inline-flex min-h-[48px] items-center justify-center bg-[#742A3A] px-8 py-3.5 text-xs font-medium tracking-[0.16em] uppercase text-white transition-colors duration-200 hover:bg-[#5B1F2C] whitespace-nowrap cursor-pointer"
            >
              Explore Our World
            </button>
            <Link
              to="/contact"
              className="inline-flex min-h-[48px] items-center justify-center border border-white/55 bg-white/5 px-8 py-3.5 text-xs font-medium tracking-[0.16em] uppercase text-white backdrop-blur-xs transition-colors duration-200 hover:bg-white hover:text-[#252321] whitespace-nowrap"
            >
              Discuss Your Project
            </Link>
          </motion.div>
        </div>

        {/* Bottom bar: Scroll cue + subtle playback control */}
        <div className="mt-14 sm:mt-16 flex items-center justify-between">
          <button
            type="button"
            onClick={onExploreClick}
            aria-label="Scroll to introduction"
            className="group inline-flex items-center gap-3 text-xs tracking-[0.18em] uppercase text-[#E8E4DD]/85 hover:text-white transition-colors cursor-pointer"
          >
            <span>Scroll</span>
            <motion.span
              animate={prefersReduced ? undefined : { y: [0, 5, 0] }}
              transition={{ duration: 2.2, repeat: Infinity, ease: 'easeInOut' }}
              className="inline-flex"
            >
              <ArrowDown className="h-3.5 w-3.5" />
            </motion.span>
          </button>

          {!videoFailed && (
            <button
              type="button"
              onClick={togglePlayback}
              aria-label={isPlaying ? 'Pause background architectural film' : 'Play background architectural film'}
              className="inline-flex h-11 w-11 items-center justify-center border border-white/30 bg-black/25 text-white/85 backdrop-blur-xs transition-colors hover:border-white hover:text-white cursor-pointer"
            >
              {isPlaying ? <Pause className="h-3.5 w-3.5" /> : <Play className="h-3.5 w-3.5" />}
            </button>
          )}
        </div>
      </div>
    </section>
  );
}
