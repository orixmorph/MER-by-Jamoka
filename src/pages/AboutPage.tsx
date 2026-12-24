import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import { MediaImage } from '../components/MediaImage';
import { FadeReveal, LineReveal, ParallaxFrame } from '../components/Reveal';
import { FinalCtaBanner } from '../components/FinalCtaBanner';
import { STUDIO_IMAGES } from '../config/media';
import { SERVICES } from '../data/services';

const COMMITMENTS = [
  {
    number: '01',
    title: 'Architectural Cohesion',
    body: 'Exterior massing, interior joinery, landscape geometry, and furniture proportions are conceived together so nothing feels added as an afterthought.',
  },
  {
    number: '02',
    title: 'Material Integrity',
    body: 'We favour honest, tactile natural materials—honed travertine, lime plaster, smoked oak, raw linen, and patinated bronze—selected to age with quiet dignity.',
  },
  {
    number: '03',
    title: 'Execution Precision',
    body: 'Minimalism demands exacting site craft. Concealed technical systems, aligned stone joints, and shadow-gap details are supervised closely from structure to handover.',
  },
  {
    number: '04',
    title: 'Single-Studio Accountability',
    body: 'Clients speak with one dedicated studio rather than reconciling separate architects, contractors, interior designers, and furniture vendors.',
  },
];

export function AboutPage() {
  return (
    <div className="bg-[#141211] text-[#F7F5F2]">
      {/* Editorial Hero */}
      <section className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12 pt-32 sm:pt-40 lg:pt-48 pb-16 sm:pb-24">
        <div className="max-w-4xl">
          <FadeReveal>
            <p className="text-sm sm:text-base md:text-lg font-medium tracking-[0.18em] uppercase text-[#D07E8F]">
              About MER by Jamoka
            </p>
          </FadeReveal>
          <LineReveal delay={0.08} className="mt-5">
            <h1 className="font-serif text-[clamp(2.6rem,5.4vw,4.75rem)] font-light leading-[1.06] text-[#F7F5F2]">
              A vision for living, realised through design.
            </h1>
          </LineReveal>
          <FadeReveal delay={0.18}>
            <p className="mt-8 max-w-2xl text-base sm:text-lg font-light leading-[1.8] text-[#B8B1A9]">
              MER by Jamoka is a luxury villa development, architecture, interior design, and
              bespoke furniture studio dedicated to creating calm, enduring homes through a
              single integrated vision.
            </p>
          </FadeReveal>
        </div>

        <div className="mt-14 sm:mt-20">
          <ParallaxFrame className="aspect-[16/9] max-h-[720px] w-full">
            <MediaImage
              src={STUDIO_IMAGES.courtyardPool}
              alt="Serene travertine poolside terrace and timber pergola by MER by Jamoka"
              priority
              className="h-full w-full"
            />
          </ParallaxFrame>
        </div>
      </section>

      {/* Our Story */}
      <section className="border-t border-white/10">
        <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12 py-24 sm:py-32">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
            <div className="lg:col-span-4">
              <FadeReveal>
                <p className="text-sm sm:text-base font-medium tracking-[0.18em] uppercase text-[#D07E8F]">
                  01. Our Story
                </p>
                <h2 className="mt-4 font-serif text-3xl sm:text-4xl font-light leading-[1.12] text-[#F7F5F2]">
                  Born from a desire for quiet permanence.
                </h2>
              </FadeReveal>
            </div>
            <div className="lg:col-span-7 lg:col-start-6 space-y-6 text-base sm:text-[17px] font-light leading-[1.85] text-[#E8E4DD]">
              <FadeReveal>
                <p>
                  MER by Jamoka was created around a clear conviction: building a private villa
                  should never feel fragmented across disconnected consultants, contractors, and
                  suppliers. Too often, architectural clarity is compromised during execution,
                  or interiors feel detached from the structure that frames them.
                </p>
              </FadeReveal>
              <FadeReveal delay={0.08}>
                <p className="text-[#B8B1A9]">
                  We bring architecture, villa construction, interior design, bespoke furniture,
                  and landscape planning into one cohesive studio—allowing every residence to
                  evolve naturally from an empty plot into a serene, fully realised home.
                </p>
              </FadeReveal>
            </div>
          </div>
        </div>
      </section>

      {/* Our Philosophy */}
      <section className="border-t border-[#742A3A]/30 bg-[#1B1617]">
        <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12 py-24 sm:py-32 lg:py-40">
          <div className="grid grid-cols-1 gap-14 lg:grid-cols-12 lg:gap-16 items-center">
            <div className="lg:col-span-6 space-y-6">
              <FadeReveal>
                <p className="text-sm sm:text-base font-medium tracking-[0.18em] uppercase text-[#D07E8F]">
                  02. Our Philosophy
                </p>
              </FadeReveal>
              <LineReveal delay={0.08}>
                <h2 className="font-serif text-[clamp(2.2rem,3.8vw,3.4rem)] font-light leading-[1.1] text-[#F7F5F2]">
                  Restraint is the highest form of luxury.
                </h2>
              </LineReveal>
              <FadeReveal delay={0.16} className="space-y-5 text-base leading-[1.85] text-[#B8B1A9]">
                <p>
                  Rather than pursuing ornament or visual excess, our design language centres
                  on proportion, daylight, tactile materials, and spatial calm. When a room is
                  proportioned with discipline and crafted from natural stone and warm timber,
                  it needs very little else.
                </p>
                <p>
                  Each home is composed around the way light moves across surfaces throughout
                  the day—opening effortlessly toward water, shade, and private gardens while
                  preserving an intimate sense of sanctuary within.
                </p>
              </FadeReveal>
            </div>

            <div className="lg:col-span-5 lg:col-start-8">
              <MediaImage
                src={STUDIO_IMAGES.architectureDetail}
                alt="Minimalist skylit gallery corridor with travertine floating stairs"
                aspectClassName="aspect-[3/4]"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Our Approach */}
      <section className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12 py-24 sm:py-32 lg:py-40">
        <div className="grid grid-cols-1 gap-14 lg:grid-cols-12 lg:gap-16 items-stretch">
          <div className="lg:col-span-6">
            <MediaImage
              src={STUDIO_IMAGES.bespokeFurniture}
              alt="Custom dining suite and fluted timber joinery crafted by MER by Jamoka"
              className="h-full min-h-[380px]"
            />
          </div>

          <div className="lg:col-span-5 lg:col-start-8 flex flex-col justify-center space-y-6">
            <FadeReveal>
              <p className="text-sm sm:text-base font-medium tracking-[0.18em] uppercase text-[#D07E8F]">
                03. Our Approach
              </p>
              <h2 className="mt-4 font-serif text-[clamp(2.1rem,3.6vw,3.2rem)] font-light leading-[1.12] text-[#F7F5F2]">
                Integrated from concept to final placement.
              </h2>
            </FadeReveal>
            <FadeReveal delay={0.12} className="space-y-5 text-base leading-[1.85] text-[#B8B1A9]">
              <p>
                Architecture, interior design, and bespoke furniture are never handed off in
                silos. Our architects, engineers, interior specialists, and furniture makers
                collaborate from the earliest sketches—resolving structural spans, concealed
                lighting, stone veining, and seating layouts simultaneously.
              </p>
              <p>
                The result is a residence where every threshold, material junction, and custom
                piece belongs to one unmistakable language.
              </p>
            </FadeReveal>
            <FadeReveal delay={0.18} className="pt-2">
              <p className="font-serif text-xl italic text-[#D07E8F]">
                We imagine it. We design it. We build it. We furnish it. You live it.
              </p>
            </FadeReveal>
          </div>
        </div>
      </section>

      {/* Our Expertise */}
      <section className="border-t border-white/10 bg-[#191616]">
        <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12 py-24 sm:py-32">
          <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between pb-12 border-b border-white/10">
            <div>
              <p className="text-sm sm:text-base font-medium tracking-[0.18em] uppercase text-[#D07E8F]">
                04. Our Expertise
              </p>
              <h2 className="mt-4 font-serif text-3xl sm:text-4xl font-light text-[#F7F5F2]">
                Seven disciplines under one roof.
              </h2>
            </div>
            <Link
              to="/services"
              className="group inline-flex items-center gap-2 text-xs font-medium tracking-[0.16em] uppercase text-[#E8E4DD] hover:text-[#D07E8F] whitespace-nowrap"
            >
              <span className="editorial-link">View All Services</span>
              <ArrowUpRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="divide-y divide-white/10">
            {SERVICES.map((service) => (
              <Link
                key={service.slug}
                to={`/services/${service.slug}`}
                className="group grid grid-cols-1 gap-2 py-6 md:grid-cols-12 md:items-baseline transition-colors"
              >
                <span className="text-xs tabular-nums text-[#D07E8F] md:col-span-1">
                  {service.number}.
                </span>
                <h3 className="font-serif text-2xl font-light text-[#F7F5F2] group-hover:text-[#D07E8F] transition-colors md:col-span-4">
                  {service.title}
                </h3>
                <p className="text-sm text-[#B8B1A9] md:col-span-6">{service.summary}</p>
                <span className="hidden md:flex justify-end text-[#9E968E] group-hover:text-[#D07E8F] md:col-span-1">
                  <ArrowUpRight className="h-4 w-4" />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Our Commitment to Quality */}
      <section className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12 py-24 sm:py-32 lg:py-40">
        <div className="max-w-2xl">
          <FadeReveal>
            <p className="text-sm sm:text-base font-medium tracking-[0.18em] uppercase text-[#D07E8F]">
              05. Our Commitment to Quality
            </p>
            <h2 className="mt-4 font-serif text-[clamp(2.2rem,3.8vw,3.4rem)] font-light leading-[1.1] text-[#F7F5F2]">
              Crafted with patience, delivered with rigour.
            </h2>
          </FadeReveal>
        </div>

        <div className="mt-14 grid grid-cols-1 gap-x-12 gap-y-12 md:grid-cols-2 border-t border-white/10 pt-12">
          {COMMITMENTS.map((item) => (
            <FadeReveal key={item.number} className="space-y-3">
              <span className="text-xs tabular-nums text-[#D07E8F]">{item.number}.</span>
              <h3 className="font-serif text-2xl sm:text-3xl font-light text-[#F7F5F2]">
                {item.title}
              </h3>
              <p className="text-base leading-[1.8] text-[#B8B1A9]">{item.body}</p>
            </FadeReveal>
          ))}
        </div>
      </section>

      <FinalCtaBanner
        headline="Let us shape a residence around your way of living."
        ctaLabel="Discuss Your Vision"
      />
    </div>
  );
}
