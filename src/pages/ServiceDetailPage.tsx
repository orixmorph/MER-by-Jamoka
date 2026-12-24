import { useRef } from 'react';
import { Link, Navigate, useParams } from 'react-router-dom';
import { ArrowLeft, ArrowRight, ArrowUpRight } from 'lucide-react';
import { getServiceBySlug, SERVICES } from '../data/services';
import { PROJECTS } from '../data/projects';
import { MediaImage } from '../components/MediaImage';
import { FadeReveal, LineReveal, ParallaxFrame } from '../components/Reveal';
import { FinalCtaBanner } from '../components/FinalCtaBanner';
import { useMobileScrollTint } from '../hooks/useMobileScrollTint';

export function ServiceDetailPage() {
  const { slug } = useParams<{ slug: string }>();
  const service = slug ? getServiceBySlug(slug) : undefined;
  const heroRef = useRef<HTMLElement>(null);
  const mobileTinted = useMobileScrollTint(heroRef, true, 2000);

  if (!service) {
    return <Navigate to="/services" replace />;
  }

  const currentIdx = SERVICES.findIndex((s) => s.slug === service.slug);
  const prevService = SERVICES[(currentIdx - 1 + SERVICES.length) % SERVICES.length];
  const nextService = SERVICES[(currentIdx + 1) % SERVICES.length];
  const relatedProjects = PROJECTS.filter((p) =>
    service.relatedProjectSlugs.includes(p.slug)
  );

  return (
    <div className="bg-[#141211] text-[#F7F5F2]">
      {/* 1. Cinematic Service Hero */}
      <section
        ref={heroRef}
        data-mobile-tinted={mobileTinted ? 'true' : 'false'}
        className="mer-photo-frame relative flex min-h-[70svh] items-end overflow-hidden bg-[#141211] text-white"
      >
        <div className="absolute inset-0">
          <img
            src={service.heroImage}
            alt={service.title}
            referrerPolicy="no-referrer"
            className="mer-photo-img h-full w-full object-cover"
          />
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
            className="absolute inset-0 bg-gradient-to-t from-[#141211]/90 via-[#141211]/45 to-[#141211]/45"
          />
        </div>

        <div className="relative z-10 mx-auto w-full max-w-[1440px] px-5 sm:px-8 lg:px-12 pt-36 pb-16 sm:pb-24">
          <Link
            to="/services"
            className="inline-flex items-center gap-2 text-xs tracking-[0.16em] uppercase text-[#E8E4DD]/85 hover:text-white transition-colors"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            <span>All Services</span>
          </Link>

          <p className="mt-8 text-sm sm:text-base tabular-nums tracking-[0.18em] uppercase text-[#D07E8F]">
            Discipline {service.number} / 07
          </p>
          <LineReveal className="mt-3 max-w-4xl">
            <h1 className="font-serif text-[clamp(2.5rem,5.2vw,4.6rem)] font-light leading-[1.06] text-white">
              {service.title}
            </h1>
          </LineReveal>
          <p className="mt-5 max-w-xl text-base sm:text-lg font-light leading-relaxed text-[#E8E4DD]/90">
            {service.tagline}
          </p>
        </div>
      </section>

      {/* 2. Service Introduction + Varied Editorial Imagery */}
      <section className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12 py-20 sm:py-28 lg:py-36">
        {service.layoutVariant === 'split-offset' && (
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16 items-start">
            <div className="lg:col-span-5 space-y-6">
              <FadeReveal>
                <p className="text-sm sm:text-base font-medium tracking-[0.18em] uppercase text-[#D07E8F]">
                  Overview
                </p>
                <h2 className="mt-4 font-serif text-3xl sm:text-4xl font-light leading-[1.12] text-[#F7F5F2]">
                  {service.tagline}
                </h2>
                <p className="mt-6 text-base sm:text-[17px] leading-[1.85] text-[#B8B1A9]">
                  {service.editorialIntro}
                </p>
              </FadeReveal>
              <div className="pt-8">
                <MediaImage
                  src={service.detailImage}
                  alt={`${service.title} architectural detail`}
                  aspectClassName="aspect-[4/3]"
                />
              </div>
            </div>

            <div className="lg:col-span-6 lg:col-start-7">
              <MediaImage
                src={service.secondaryImage}
                alt={`${service.title} interior study`}
                aspectClassName="aspect-[3/4]"
              />
            </div>
          </div>
        )}

        {service.layoutVariant === 'monolith-wide' && (
          <div className="space-y-16">
            <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
              <div className="lg:col-span-5">
                <p className="text-sm sm:text-base font-medium tracking-[0.18em] uppercase text-[#D07E8F]">
                  Overview
                </p>
                <h2 className="mt-4 font-serif text-3xl sm:text-4xl font-light leading-[1.12] text-[#F7F5F2]">
                  {service.tagline}
                </h2>
              </div>
              <div className="lg:col-span-6 lg:col-start-7">
                <p className="text-base sm:text-[17px] leading-[1.85] text-[#B8B1A9]">
                  {service.editorialIntro}
                </p>
              </div>
            </div>

            <ParallaxFrame className="aspect-[16/9] max-h-[640px] w-full">
              <MediaImage
                src={service.secondaryImage}
                alt={`${service.title} architectural perspective`}
                className="h-full w-full"
              />
            </ParallaxFrame>
          </div>
        )}

        {service.layoutVariant === 'editorial-asymmetric' && (
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-14 items-center">
            <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-6">
              <MediaImage
                src={service.secondaryImage}
                alt={`${service.title} detail`}
                aspectClassName="aspect-[3/4]"
              />
              <div className="sm:mt-16">
                <MediaImage
                  src={service.detailImage}
                  alt={`${service.title} material study`}
                  aspectClassName="aspect-[3/4]"
                />
              </div>
            </div>

            <div className="lg:col-span-5 space-y-6">
              <p className="text-sm sm:text-base font-medium tracking-[0.18em] uppercase text-[#D07E8F]">
                Overview
              </p>
              <h2 className="font-serif text-3xl sm:text-4xl font-light leading-[1.12] text-[#F7F5F2]">
                {service.tagline}
              </h2>
              <p className="text-base sm:text-[17px] leading-[1.85] text-[#B8B1A9]">
                {service.editorialIntro}
              </p>
            </div>
          </div>
        )}
      </section>

      {/* 3. Detailed Service Breakdown */}
      <section className="border-t border-white/10 bg-[#191616]">
        <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12 py-24 sm:py-32">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
            <div className="lg:col-span-4">
              <p className="text-sm sm:text-base font-medium tracking-[0.18em] uppercase text-[#D07E8F]">
                Scope of Work
              </p>
              <h2 className="mt-4 font-serif text-3xl sm:text-4xl font-light leading-[1.12] text-[#F7F5F2]">
                What this discipline encompasses.
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-[#B8B1A9]">
                Available as part of a full turnkey villa commission or tailored to a specific
                project phase.
              </p>
            </div>

            <div className="lg:col-span-7 lg:col-start-6">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-10 divide-y divide-white/10 border-t border-b border-white/10">
                {service.capabilities.map((item, idx) => (
                  <div key={item} className="flex items-baseline gap-4 py-4">
                    <span className="text-xs tabular-nums text-[#D07E8F]">
                      {String(idx + 1).padStart(2, '0')}.
                    </span>
                    <span className="text-base font-light text-[#F7F5F2]">{item}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4. Our Process for this Discipline */}
      <section className="border-t border-[#742A3A]/30 bg-[#1B1617]">
        <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12 py-24 sm:py-32">
          <p className="text-sm sm:text-base font-medium tracking-[0.18em] uppercase text-[#D07E8F]">
            Our Process
          </p>
          <h2 className="mt-4 font-serif text-3xl sm:text-4xl font-light text-[#F7F5F2]">
            How we deliver {service.shortTitle.toLowerCase()}.
          </h2>

          <div className="mt-14 grid grid-cols-1 gap-10 md:grid-cols-3 border-t border-white/15 pt-10">
            {service.processHighlights.map((step, idx) => (
              <FadeReveal key={step.stage} delay={idx * 0.08} className="space-y-3">
                <span className="text-xs tabular-nums text-[#D07E8F]">
                  {String(idx + 1).padStart(2, '0')}.
                </span>
                <h3 className="font-serif text-2xl font-light text-[#F7F5F2]">
                  {step.stage}
                </h3>
                <p className="text-sm sm:text-base leading-[1.75] text-[#B8B1A9]">
                  {step.detail}
                </p>
              </FadeReveal>
            ))}
          </div>
        </div>
      </section>

      {/* 5. Related Residences */}
      {relatedProjects.length > 0 && (
        <section className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12 py-24 sm:py-32">
          <div className="flex items-end justify-between pb-12">
            <div>
              <p className="text-sm sm:text-base font-medium tracking-[0.18em] uppercase text-[#D07E8F]">
                Related Residences
              </p>
              <h2 className="mt-3 font-serif text-3xl sm:text-4xl font-light text-[#F7F5F2]">
                Where this discipline comes to life.
              </h2>
            </div>
            <Link
              to="/projects"
              className="hidden sm:inline-flex items-center gap-2 text-xs font-medium tracking-[0.16em] uppercase text-[#E8E4DD] hover:text-[#D07E8F]"
            >
              <span className="editorial-link">All Projects</span>
              <ArrowUpRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 gap-10 md:grid-cols-2">
            {relatedProjects.map((project) => (
              <Link key={project.slug} to={`/projects/${project.slug}`} className="group block">
                <MediaImage
                  src={project.heroImage}
                  alt={project.name}
                  aspectClassName="aspect-[16/10]"
                  hoverZoom
                />
                <div className="mt-4 flex items-baseline justify-between gap-4">
                  <div>
                    <h3 className="font-serif text-2xl sm:text-3xl font-light text-[#F7F5F2] group-hover:text-[#D07E8F] transition-colors">
                      {project.name}
                    </h3>
                    <p className="mt-1 text-xs text-[#B8B1A9]">
                      {project.location} · {project.category} ·{' '}
                      <span className="text-[#D07E8F]">{project.status}</span>
                    </p>
                  </div>
                  <ArrowUpRight className="h-4 w-4 text-[#B8B1A9] group-hover:text-[#D07E8F]" />
                </div>
              </Link>
            ))}
          </div>
        </section>
      )}

      {/* Adjacent Discipline Navigation */}
      <section className="border-t border-white/10 bg-[#191616]">
        <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12 py-12 grid grid-cols-1 sm:grid-cols-2 gap-8">
          <Link
            to={`/services/${prevService.slug}`}
            className="group flex flex-col items-start gap-2"
          >
            <span className="inline-flex items-center gap-2 text-xs tracking-[0.14em] uppercase text-[#B8B1A9]">
              <ArrowLeft className="h-3.5 w-3.5 transition-transform group-hover:-translate-x-1" />
              Previous Discipline
            </span>
            <span className="font-serif text-2xl font-light text-[#F7F5F2] group-hover:text-[#D07E8F] transition-colors">
              {prevService.number}. {prevService.title}
            </span>
          </Link>

          <Link
            to={`/services/${nextService.slug}`}
            className="group flex flex-col items-start sm:items-end gap-2 sm:text-right"
          >
            <span className="inline-flex items-center gap-2 text-xs tracking-[0.14em] uppercase text-[#B8B1A9]">
              Next Discipline
              <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
            </span>
            <span className="font-serif text-2xl font-light text-[#F7F5F2] group-hover:text-[#D07E8F] transition-colors">
              {nextService.number}. {nextService.title}
            </span>
          </Link>
        </div>
      </section>

      <FinalCtaBanner
        headline={`Discuss ${service.shortTitle.toLowerCase()} for your residence.`}
        ctaLabel="Enquire Now"
      />
    </div>
  );
}
