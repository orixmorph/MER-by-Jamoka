import { useRef, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { HeroVideo } from '../components/HeroVideo';
import { FadeReveal, LineReveal } from '../components/Reveal';
import { DEVELOPMENT_PROCESS } from '../data/services';

export function HomePage() {
  const processRef = useRef<HTMLElement>(null);
  const prefersReduced = useReducedMotion();
  const [activeProcessIndex, setActiveProcessIndex] = useState(0);

  const activeProcess = DEVELOPMENT_PROCESS[activeProcessIndex];

  const scrollToProcess = () => {
    processRef.current?.scrollIntoView({ behavior: prefersReduced ? 'auto' : 'smooth' });
  };

  return (
    <div className="bg-[#141211] text-[#F7F5F2]">
      {/* SECTION 01 — HERO VIDEO */}
      <HeroVideo onExploreClick={scrollToProcess} />

      {/* SECTION 02 — OUR PROCESS (Interactive Connected Journey) */}
      <section
        ref={processRef}
        className="bg-gradient-to-b from-[#141211] via-[#161314] to-[#121010]"
      >
        <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12 py-24 sm:py-32 lg:py-40">
          <div className="max-w-2xl">
            <FadeReveal>
              <p className="text-sm sm:text-base md:text-lg font-medium tracking-[0.18em] uppercase text-[#D07E8F]">
                Our Process
              </p>
            </FadeReveal>
            <LineReveal delay={0.08} className="mt-4">
              <h2 className="font-serif text-[clamp(2.25rem,3.8vw,3.5rem)] font-light leading-[1.1] text-[#F7F5F2]">
                From vision to reality.
              </h2>
            </LineReveal>
            <FadeReveal delay={0.16}>
              <p className="mt-5 text-base leading-relaxed text-[#B8B1A9]">
                Six structured stages guiding an empty plot into a bespoke, fully furnished
                home—with one studio accountable throughout.
              </p>
            </FadeReveal>
          </div>

          {/* Connected Step Selector Bar */}
          <div className="mt-14 relative">
            <div
              aria-hidden="true"
              className="hidden md:block absolute left-0 right-0 top-[22px] h-px bg-white/15"
            />
            <div
              aria-hidden="true"
              className="hidden md:block absolute left-0 top-[22px] h-px bg-[#742A3A] transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)]"
              style={{
                width: `${(activeProcessIndex / (DEVELOPMENT_PROCESS.length - 1)) * 100}%`,
              }}
            />

            <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-6 md:gap-4">
              {DEVELOPMENT_PROCESS.map((stage, idx) => {
                const isActive = idx === activeProcessIndex;
                const isPast = idx <= activeProcessIndex;
                return (
                  <button
                    key={stage.number}
                    type="button"
                    onClick={() => setActiveProcessIndex(idx)}
                    aria-pressed={isActive}
                    className="group relative flex flex-col items-start pt-3 md:pt-10 pb-3 text-left transition-colors cursor-pointer"
                  >
                    <span
                      aria-hidden="true"
                      className={`hidden md:block absolute top-[18px] left-0 h-2.5 w-2.5 border transition-colors duration-300 ${
                        isActive
                          ? 'border-[#D07E8F] bg-[#742A3A]'
                          : isPast
                            ? 'border-[#742A3A] bg-[#141211]'
                            : 'border-white/30 bg-[#141211] group-hover:border-[#D07E8F]'
                      }`}
                    />
                    <span
                      className={`text-xs tabular-nums transition-colors ${
                        isActive ? 'text-[#D07E8F] font-medium' : 'text-[#9E968E]'
                      }`}
                    >
                      {stage.number}.
                    </span>
                    <span
                      className={`mt-1 font-serif text-xl sm:text-2xl font-light transition-colors ${
                        isActive
                          ? 'text-[#F7F5F2]'
                          : 'text-[#9E968E] group-hover:text-[#F7F5F2]'
                      }`}
                    >
                      {stage.title}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Active Process Detail Spread */}
          <div className="mt-10 border-t border-white/10 pt-10">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeProcess.number}
                initial={prefersReduced ? { opacity: 1 } : { opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={prefersReduced ? { opacity: 0 } : { opacity: 0, y: -6 }}
                transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
                className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-baseline"
              >
                <div className="lg:col-span-5">
                  <p className="text-xs tabular-nums tracking-[0.16em] uppercase text-[#D07E8F]">
                    Stage {activeProcess.number} of 06
                  </p>
                  <h3 className="mt-2 font-serif text-3xl sm:text-4xl font-light text-[#F7F5F2]">
                    {activeProcess.title} — {activeProcess.summary}
                  </h3>
                </div>
                <div className="lg:col-span-6 lg:col-start-7 flex flex-col justify-between gap-6">
                  <p className="text-base leading-[1.8] text-[#B8B1A9]">
                    {activeProcess.detail}
                  </p>
                  <div className="flex items-center gap-4">
                    <button
                      type="button"
                      onClick={() =>
                        setActiveProcessIndex(
                          (prev) =>
                            (prev - 1 + DEVELOPMENT_PROCESS.length) %
                            DEVELOPMENT_PROCESS.length
                        )
                      }
                      className="min-h-[44px] border border-white/20 px-5 text-xs tracking-[0.12em] uppercase text-[#E8E4DD] hover:border-[#742A3A] hover:text-white transition-colors cursor-pointer"
                    >
                      Previous
                    </button>
                    <button
                      type="button"
                      onClick={() =>
                        setActiveProcessIndex(
                          (prev) => (prev + 1) % DEVELOPMENT_PROCESS.length
                        )
                      }
                      className="min-h-[44px] bg-[#742A3A] px-5 text-xs tracking-[0.12em] uppercase text-white hover:bg-[#8B3447] transition-colors cursor-pointer"
                    >
                      Next Stage
                    </button>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </section>
    </div>
  );
}
