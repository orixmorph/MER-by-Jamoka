import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import { SERVICES } from '../data/services';
import { MediaImage } from '../components/MediaImage';
import { FadeReveal, LineReveal } from '../components/Reveal';
import { FinalCtaBanner } from '../components/FinalCtaBanner';

export function ServicesPage() {
  return (
    <div className="bg-[#141211] text-[#F7F5F2]">
      {/* Page Intro */}
      <section className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12 pt-32 sm:pt-40 lg:pt-48 pb-16 sm:pb-24 border-b border-white/10">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <FadeReveal>
              <p className="text-sm sm:text-base md:text-lg font-medium tracking-[0.18em] uppercase text-[#D07E8F]">
                Integrated Services
              </p>
            </FadeReveal>
            <LineReveal delay={0.08} className="mt-5">
              <h1 className="font-serif text-[clamp(2.5rem,5vw,4.5rem)] font-light leading-[1.06] text-[#F7F5F2]">
                From an empty plot to a fully furnished home.
              </h1>
            </LineReveal>
          </div>
          <FadeReveal delay={0.16} className="lg:col-span-5">
            <p className="text-base leading-[1.8] text-[#B8B1A9]">
              MER by Jamoka can steward every stage of your villa development—uniting
              architecture, construction, interiors, bespoke furniture, landscape design,
              management, and turnkey handover into one seamless experience.
            </p>
          </FadeReveal>
        </div>
      </section>

      {/* Editorial Alternating Service Plates */}
      <section className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12 py-16 sm:py-24">
        <div className="divide-y divide-white/10">
          {SERVICES.map((service, idx) => {
            const isReversed = idx % 2 === 1;
            return (
              <article
                key={service.slug}
                className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-14 py-16 sm:py-24 items-center"
              >
                <div
                  className={`lg:col-span-7 ${isReversed ? 'lg:order-2' : 'lg:order-1'}`}
                >
                  <Link to={`/services/${service.slug}`} className="group block">
                    <MediaImage
                      src={service.heroImage}
                      alt={service.title}
                      aspectClassName="aspect-[16/10]"
                      hoverZoom
                    />
                  </Link>
                </div>

                <div
                  className={`lg:col-span-5 ${isReversed ? 'lg:order-1' : 'lg:order-2'}`}
                >
                  <FadeReveal className="space-y-5">
                    <span className="text-xs tabular-nums tracking-[0.14em] text-[#D07E8F]">
                      {service.number}.
                    </span>
                    <h2 className="font-serif text-3xl sm:text-4xl font-light leading-[1.12] text-[#F7F5F2]">
                      <Link
                        to={`/services/${service.slug}`}
                        className="hover:text-[#D07E8F] transition-colors"
                      >
                        {service.title}
                      </Link>
                    </h2>
                    <p className="text-base leading-[1.8] text-[#B8B1A9]">
                      {service.editorialIntro}
                    </p>

                    <div className="pt-2 border-t border-white/10">
                      <p className="text-xs leading-relaxed text-[#9E968E]">
                        {service.capabilities.slice(0, 5).join(' · ')}
                      </p>
                    </div>

                    <div className="pt-3">
                      <Link
                        to={`/services/${service.slug}`}
                        className="group inline-flex items-center gap-2.5 text-xs font-medium tracking-[0.16em] uppercase text-[#F7F5F2] hover:text-[#D07E8F] transition-colors"
                      >
                        <span className="editorial-link">Discover More</span>
                        <ArrowUpRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                      </Link>
                    </div>
                  </FadeReveal>
                </div>
              </article>
            );
          })}
        </div>
      </section>

      <FinalCtaBanner
        headline="Looking for a single partner across every discipline?"
        ctaLabel="Discuss Your Villa"
      />
    </div>
  );
}
