import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { PROJECTS, ProjectCategory, ProjectStatus } from '../data/projects';
import { MediaImage } from '../components/MediaImage';
import { FadeReveal, LineReveal } from '../components/Reveal';
import { PortfolioCursor } from '../components/PortfolioCursor';
import { FinalCtaBanner } from '../components/FinalCtaBanner';

const CATEGORY_FILTERS: ('All' | ProjectCategory)[] = [
  'All',
  'Turnkey Villa',
  'Architecture & Interiors',
  'Bespoke Residence',
];

const STATUS_FILTERS: ('All Statuses' | ProjectStatus)[] = [
  'All Statuses',
  'In Development',
  'Under Construction',
  'Concept',
];

export function ProjectsPage() {
  const [selectedCategory, setSelectedCategory] = useState<'All' | ProjectCategory>('All');
  const [selectedStatus, setSelectedStatus] = useState<'All Statuses' | ProjectStatus>(
    'All Statuses'
  );
  const [cursorLabel, setCursorLabel] = useState<string | null>(null);

  const filteredProjects = useMemo(() => {
    return PROJECTS.filter((project) => {
      const matchCategory =
        selectedCategory === 'All' || project.category === selectedCategory;
      const matchStatus =
        selectedStatus === 'All Statuses' || project.status === selectedStatus;
      return matchCategory && matchStatus;
    });
  }, [selectedCategory, selectedStatus]);

  return (
    <div className="bg-[#141211] text-[#F7F5F2]">
      <PortfolioCursor label={cursorLabel} />

      {/* Header */}
      <section className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12 pt-32 sm:pt-40 lg:pt-48 pb-12 sm:pb-16 border-b border-white/10">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <FadeReveal>
              <p className="text-sm sm:text-base md:text-lg font-medium tracking-[0.18em] uppercase text-[#D07E8F]">
                Portfolio
              </p>
            </FadeReveal>
            <LineReveal delay={0.08} className="mt-4">
              <h1 className="font-serif text-[clamp(2.6rem,5vw,4.5rem)] font-light leading-[1.06] text-[#F7F5F2]">
                Architectural Residences.
              </h1>
            </LineReveal>
          </div>
          <FadeReveal delay={0.14} className="lg:col-span-5">
            <p className="text-base leading-[1.8] text-[#B8B1A9]">
              Explore our residences in concept, development, and construction—each conceived
              as a quiet study in light, natural stone, bespoke joinery, and effortless living.
            </p>
          </FadeReveal>
        </div>

        {/* Interactive Filter Controls */}
        <div className="mt-12 flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <div
            role="group"
            aria-label="Filter by project category"
            className="flex flex-wrap items-center gap-2"
          >
            {CATEGORY_FILTERS.map((category) => {
              const active = selectedCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  onClick={() => setSelectedCategory(category)}
                  className={`min-h-[40px] px-4 py-2 text-xs tracking-[0.12em] uppercase transition-colors whitespace-nowrap cursor-pointer ${
                    active
                      ? 'bg-[#742A3A] text-white'
                      : 'bg-transparent text-[#B8B1A9] border border-white/15 hover:border-[#742A3A] hover:text-white'
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>

          <div
            role="group"
            aria-label="Filter by project status"
            className="flex flex-wrap items-center gap-4 text-xs"
          >
            {STATUS_FILTERS.map((status) => {
              const active = selectedStatus === status;
              return (
                <button
                  key={status}
                  type="button"
                  onClick={() => setSelectedStatus(status)}
                  className={`py-2 tracking-[0.1em] uppercase transition-colors whitespace-nowrap cursor-pointer border-b ${
                    active
                      ? 'border-[#D07E8F] text-[#D07E8F] font-medium'
                      : 'border-transparent text-[#B8B1A9] hover:text-white'
                  }`}
                >
                  {status}
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* Editorial Asymmetric Portfolio Grid */}
      <section className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12 py-16 sm:py-24">
        {filteredProjects.length === 0 ? (
          <div className="py-24 text-center">
            <p className="font-serif text-3xl font-light text-[#F7F5F2]">
              No residences match that filter combination.
            </p>
            <button
              type="button"
              onClick={() => {
                setSelectedCategory('All');
                setSelectedStatus('All Statuses');
              }}
              className="mt-6 min-h-[44px] border border-white/25 px-6 text-xs tracking-[0.14em] uppercase text-[#F7F5F2] hover:bg-[#742A3A] hover:border-[#742A3A] transition-colors cursor-pointer"
            >
              Reset Filters
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-x-10 gap-y-20 md:grid-cols-12">
            <AnimatePresence mode="popLayout">
              {filteredProjects.map((project, idx) => {
                const isLead = idx === 0 && filteredProjects.length > 2;
                const colClass = isLead
                  ? 'md:col-span-12'
                  : idx % 2 === 1
                    ? 'md:col-span-7'
                    : 'md:col-span-5 md:mt-14';

                return (
                  <motion.div
                    key={project.slug}
                    layout
                    initial={{ opacity: 0, y: 16 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 8 }}
                    transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
                    className={colClass}
                  >
                    <Link
                      to={`/projects/${project.slug}`}
                      onMouseEnter={() => setCursorLabel('View Residence')}
                      onMouseLeave={() => setCursorLabel(null)}
                      className="group block"
                    >
                      <MediaImage
                        src={project.heroImage}
                        alt={`${project.name} — ${project.tagline}`}
                        aspectClassName={isLead ? 'aspect-[16/9]' : 'aspect-[4/3]'}
                        hoverZoom
                      />

                      <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-baseline sm:justify-between border-b border-white/10 pb-6">
                        <div>
                          <div className="flex items-baseline gap-3">
                            <span className="text-xs tabular-nums text-[#B8B1A9]">
                              No. {project.code}
                            </span>
                            <h2 className="font-serif text-3xl sm:text-4xl font-light text-[#F7F5F2] group-hover:text-[#D07E8F] transition-colors">
                              {project.name}
                            </h2>
                          </div>
                          <p className="mt-2 text-xs tracking-[0.06em] text-[#B8B1A9]">
                            {project.location} <span aria-hidden="true">·</span>{' '}
                            {project.category} <span aria-hidden="true">·</span>{' '}
                            <span className="text-[#D07E8F]">{project.status}</span>
                          </p>
                          <p className="mt-3 max-w-xl text-sm leading-relaxed text-[#9E968E]">
                            {project.tagline}
                          </p>
                        </div>

                        <span className="inline-flex items-center gap-2 text-xs font-medium tracking-[0.16em] uppercase text-[#E8E4DD] group-hover:text-[#D07E8F] transition-colors whitespace-nowrap shrink-0">
                          <span>View Project</span>
                          <ArrowUpRight className="h-4 w-4" />
                        </span>
                      </div>
                    </Link>
                  </motion.div>
                );
              })}
            </AnimatePresence>
          </div>
        )}
      </section>

      <FinalCtaBanner
        headline="Have a private plot in mind?"
        subtext="Speak directly with our architects about feasibility, concept direction, and full turnkey development."
        ctaLabel="Commission a Villa"
      />
    </div>
  );
}
