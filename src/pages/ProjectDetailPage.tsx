import { useRef, useState } from 'react';
import { Link, Navigate, useParams } from 'react-router-dom';
import { ArrowLeft, ArrowRight, Maximize2 } from 'lucide-react';
import { getProjectBySlug, PROJECTS } from '../data/projects';
import { MediaImage } from '../components/MediaImage';
import { FadeReveal, LineReveal } from '../components/Reveal';
import { LightboxModal } from '../components/LightboxModal';
import { FinalCtaBanner } from '../components/FinalCtaBanner';
import { useMobileScrollTint } from '../hooks/useMobileScrollTint';

export function ProjectDetailPage() {
  const { slug } = useParams<{ slug: string }>();
  const project = slug ? getProjectBySlug(slug) : undefined;
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const heroRef = useRef<HTMLElement>(null);
  const mobileTinted = useMobileScrollTint(heroRef, true, 2000);

  if (!project) {
    return <Navigate to="/projects" replace />;
  }

  const currentIdx = PROJECTS.findIndex((p) => p.slug === project.slug);
  const prevProject = PROJECTS[(currentIdx - 1 + PROJECTS.length) % PROJECTS.length];
  const nextProject = PROJECTS[(currentIdx + 1) % PROJECTS.length];

  return (
    <div className="bg-[#141211] text-[#F7F5F2]">
      <LightboxModal
        items={project.gallery}
        activeIndex={lightboxIndex}
        onClose={() => setLightboxIndex(null)}
        onNavigate={setLightboxIndex}
      />

      {/* Project Hero */}
      <section
        ref={heroRef}
        data-mobile-tinted={mobileTinted ? 'true' : 'false'}
        className="mer-photo-frame relative flex min-h-[82svh] items-end overflow-hidden bg-[#141211] text-white"
      >
        <div className="absolute inset-0">
          <img
            src={project.heroImage}
            alt={`${project.name} architectural exterior`}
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
            className="absolute inset-0 bg-gradient-to-t from-[#141211]/90 via-[#141211]/35 to-[#141211]/45"
          />
        </div>

        <div className="relative z-10 mx-auto w-full max-w-[1440px] px-5 sm:px-8 lg:px-12 pt-36 pb-16 sm:pb-24">
          <Link
            to="/projects"
            className="inline-flex items-center gap-2 text-xs tracking-[0.16em] uppercase text-[#E8E4DD]/85 hover:text-white transition-colors"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            <span>Back to Portfolio</span>
          </Link>

          <p className="mt-8 text-xs tracking-[0.16em] uppercase text-[#D07E8F]">
            {project.location} <span aria-hidden="true">·</span> {project.category}{' '}
            <span aria-hidden="true">·</span> {project.status}
          </p>
          <LineReveal className="mt-3">
            <h1 className="font-serif text-[clamp(2.75rem,6vw,5.25rem)] font-light leading-[1.03] text-white">
              {project.name}
            </h1>
          </LineReveal>
          <p className="mt-5 max-w-2xl text-base sm:text-lg font-light leading-relaxed text-[#E8E4DD]/90">
            {project.tagline}
          </p>
        </div>
      </section>

      {/* Project Overview + Specifications */}
      <section className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12 py-20 sm:py-28 lg:py-36">
        <div className="grid grid-cols-1 gap-14 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-6 space-y-6">
            <FadeReveal>
              <p className="text-sm sm:text-base font-medium tracking-[0.18em] uppercase text-[#D07E8F]">
                Project Overview
              </p>
              <h2 className="mt-4 font-serif text-3xl sm:text-4xl font-light leading-[1.12] text-[#F7F5F2]">
                Architectural calm composed around light and natural stone.
              </h2>
              <p className="mt-6 text-base sm:text-[17px] leading-[1.85] text-[#E8E4DD]">
                {project.overview}
              </p>
            </FadeReveal>

            <FadeReveal delay={0.1} className="pt-4">
              <p className="text-xs font-medium tracking-[0.16em] uppercase text-[#9E968E]">
                MER Scope
              </p>
              <p className="mt-2 text-sm leading-relaxed text-[#E8E4DD]">
                {project.scope.join(' · ')}
              </p>
            </FadeReveal>
          </div>

          {/* Specifications Table */}
          <div className="lg:col-span-5 lg:col-start-8">
            <FadeReveal>
              <p className="text-sm sm:text-base font-medium tracking-[0.18em] uppercase text-[#D07E8F] mb-6">
                Specifications
              </p>
              <dl className="divide-y divide-white/10 border-t border-b border-white/10">
                {project.specifications.map((spec) => (
                  <div
                    key={spec.label}
                    className="flex flex-col gap-1 py-4 sm:flex-row sm:items-baseline sm:justify-between sm:gap-6"
                  >
                    <dt className="text-xs tracking-[0.1em] uppercase text-[#9E968E]">
                      {spec.label}
                    </dt>
                    <dd className="text-sm font-medium text-[#F7F5F2] tabular-nums sm:text-right">
                      {spec.value}
                    </dd>
                  </div>
                ))}
              </dl>
            </FadeReveal>
          </div>
        </div>
      </section>

      {/* Architectural Concept & Exterior Design */}
      <section className="border-t border-white/10 bg-[#191616]">
        <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12 py-20 sm:py-28">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16 items-center">
            <div className="lg:col-span-6 space-y-10">
              <FadeReveal className="space-y-4">
                <p className="text-sm sm:text-base font-medium tracking-[0.18em] uppercase text-[#D07E8F]">
                  01. Architectural Concept
                </p>
                <p className="text-base sm:text-[17px] leading-[1.85] text-[#E8E4DD]">
                  {project.architecturalConcept}
                </p>
              </FadeReveal>

              <FadeReveal delay={0.1} className="space-y-4 border-t border-white/10 pt-10">
                <p className="text-sm sm:text-base font-medium tracking-[0.18em] uppercase text-[#D07E8F]">
                  02. Exterior Design
                </p>
                <p className="text-base leading-[1.85] text-[#B8B1A9]">
                  {project.exteriorDesign}
                </p>
              </FadeReveal>
            </div>

            <div className="lg:col-span-6">
              <MediaImage
                src={project.secondaryImage}
                alt={`${project.name} interior architecture`}
                aspectClassName="aspect-[4/3]"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Interior Design, Furniture & Material Palette */}
      <section className="border-t border-[#742A3A]/30 bg-[#1B1617]">
        <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12 py-20 sm:py-28">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
            <FadeReveal className="lg:col-span-6 space-y-4">
              <p className="text-sm sm:text-base font-medium tracking-[0.18em] uppercase text-[#D07E8F]">
                03. Interior Design
              </p>
              <p className="text-base sm:text-[17px] leading-[1.85] text-[#E8E4DD]">
                {project.interiorDesign}
              </p>
            </FadeReveal>

            <FadeReveal delay={0.1} className="lg:col-span-6 space-y-4">
              <p className="text-sm sm:text-base font-medium tracking-[0.18em] uppercase text-[#D07E8F]">
                04. Furniture &amp; Finishes
              </p>
              <p className="text-base sm:text-[17px] leading-[1.85] text-[#B8B1A9]">
                {project.furnitureAndFinishes}
              </p>
            </FadeReveal>
          </div>

          {/* Material Palette Swatches */}
          <div className="mt-16 border-t border-white/15 pt-12">
            <p className="text-sm sm:text-base font-medium tracking-[0.18em] uppercase text-[#D07E8F] mb-8">
              Material Palette
            </p>
            <div className="grid grid-cols-2 gap-6 sm:grid-cols-3 lg:grid-cols-5">
              {project.materials.map((material) => (
                <div key={material.name} className="space-y-3">
                  <div
                    className="h-24 w-full border border-white/15"
                    style={{ backgroundColor: material.hex }}
                    aria-hidden="true"
                  />
                  <div>
                    <p className="font-serif text-lg font-medium text-[#F7F5F2]">
                      {material.name}
                    </p>
                    <p className="text-xs text-[#B8B1A9]">{material.origin}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Full-Width Project Gallery */}
      <section className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12 py-20 sm:py-28 lg:py-36">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between pb-12">
          <div>
            <p className="text-sm sm:text-base font-medium tracking-[0.18em] uppercase text-[#D07E8F]">
              Gallery
            </p>
            <h2 className="mt-3 font-serif text-3xl sm:text-4xl font-light text-[#F7F5F2]">
              Visual Study — {project.name}
            </h2>
          </div>
          <p className="text-xs text-[#B8B1A9]">Select any plate to inspect full screen</p>
        </div>

        <div className="grid grid-cols-1 gap-8 md:grid-cols-12">
          {project.gallery.map((item, idx) => {
            const spanClass =
              item.aspect === 'wide'
                ? 'md:col-span-12'
                : item.aspect === 'tall'
                  ? 'md:col-span-5'
                  : 'md:col-span-7';
            const aspectClass =
              item.aspect === 'wide'
                ? 'aspect-[16/9]'
                : item.aspect === 'tall'
                  ? 'aspect-[3/4]'
                  : 'aspect-[4/3]';

            return (
              <div key={`${item.src}-${idx}`} className={spanClass}>
                <button
                  type="button"
                  onClick={() => setLightboxIndex(idx)}
                  className="group relative block w-full text-left cursor-pointer"
                >
                  <MediaImage
                    src={item.src}
                    alt={item.caption}
                    aspectClassName={aspectClass}
                    hoverZoom
                  />
                  <span
                    aria-hidden="true"
                    className="absolute right-4 top-4 inline-flex h-10 w-10 items-center justify-center bg-[#141211]/80 text-white opacity-0 transition-opacity duration-200 group-hover:opacity-100"
                  >
                    <Maximize2 className="h-4 w-4" />
                  </span>
                  <p className="mt-3 text-xs leading-relaxed text-[#B8B1A9]">
                    <span className="tabular-nums text-[#D07E8F] mr-2">
                      {String(idx + 1).padStart(2, '0')}.
                    </span>
                    {item.caption}
                  </p>
                </button>
              </div>
            );
          })}
        </div>
      </section>

      {/* Next / Previous Project Navigation */}
      <section className="border-t border-white/10 bg-[#191616]">
        <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12 py-14 grid grid-cols-1 sm:grid-cols-2 gap-8">
          <Link
            to={`/projects/${prevProject.slug}`}
            className="group flex flex-col items-start gap-2"
          >
            <span className="inline-flex items-center gap-2 text-xs tracking-[0.14em] uppercase text-[#B8B1A9]">
              <ArrowLeft className="h-3.5 w-3.5 transition-transform group-hover:-translate-x-1" />
              Previous Residence
            </span>
            <span className="font-serif text-3xl font-light text-[#F7F5F2] group-hover:text-[#D07E8F] transition-colors">
              {prevProject.name}
            </span>
            <span className="text-xs text-[#9E968E]">
              {prevProject.location} · {prevProject.status}
            </span>
          </Link>

          <Link
            to={`/projects/${nextProject.slug}`}
            className="group flex flex-col items-start sm:items-end gap-2 sm:text-right"
          >
            <span className="inline-flex items-center gap-2 text-xs tracking-[0.14em] uppercase text-[#B8B1A9]">
              Next Residence
              <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
            </span>
            <span className="font-serif text-3xl font-light text-[#F7F5F2] group-hover:text-[#D07E8F] transition-colors">
              {nextProject.name}
            </span>
            <span className="text-xs text-[#9E968E]">
              {nextProject.location} · {nextProject.status}
            </span>
          </Link>
        </div>
      </section>

      <FinalCtaBanner
        headline={`Interested in ${project.name} or a private commission?`}
        ctaLabel="Enquire About This Residence"
        image={project.heroImage}
      />
    </div>
  );
}
