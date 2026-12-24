import { STUDIO_IMAGES } from '../config/media';

export interface ServiceItem {
  number: string;
  slug: string;
  title: string;
  shortTitle: string;
  tagline: string;
  summary: string;
  editorialIntro: string;
  heroImage: string;
  secondaryImage: string;
  detailImage: string;
  layoutVariant: 'split-offset' | 'monolith-wide' | 'editorial-asymmetric';
  capabilities: string[];
  processHighlights: {
    stage: string;
    detail: string;
  }[];
  relatedProjectSlugs: string[];
}

export const SERVICES: ServiceItem[] = [
  {
    number: '01',
    slug: 'architecture-and-design',
    title: 'Architecture & Design',
    shortTitle: 'Architecture',
    tagline: 'Spatial clarity shaped by light, proportion, and permanence.',
    summary:
      'From initial architectural concept and façade studies to technical documentation and landscape alignment.',
    editorialIntro:
      'Every MER residence begins with an unhurried study of site, solar orientation, wind, and daily ritual. Our architectural studio translates a raw plot into calm, sculptural volumes—balancing cantilevered limestone planes, minimal-profile glazing, and quiet transitions between interior sanctuary and outdoor courtyard.',
    heroImage: STUDIO_IMAGES.heroVilla,
    secondaryImage: STUDIO_IMAGES.architectureDetail,
    detailImage: STUDIO_IMAGES.twilightPavilion,
    layoutVariant: 'split-offset',
    capabilities: [
      'Architectural concept development',
      'Architectural planning',
      'Space planning',
      'Exterior architecture',
      'Façade design',
      '3D visualisation',
      'Technical drawings',
      'Material specifications',
      'Landscape design coordination',
    ],
    processHighlights: [
      {
        stage: 'Site & Brief Study',
        detail: 'Evaluating plot geometry, views, natural light trajectory, and private living requirements.',
      },
      {
        stage: 'Volumetric Concept',
        detail: 'Developing massing models, façade compositions, and photographic visualisations.',
      },
      {
        stage: 'Technical Documentation',
        detail: 'Producing full authority-ready drawings, structural integration, and material schedules.',
      },
    ],
    relatedProjectSlugs: ['villa-072', 'villa-084'],
  },
  {
    number: '02',
    slug: 'villa-construction',
    title: 'Villa Construction',
    shortTitle: 'Construction',
    tagline: 'Architectural intent realised with disciplined site execution.',
    summary:
      'Complete structural, civil, MEP, and fine finishing execution overseen with rigorous site supervision.',
    editorialIntro:
      'Minimalist architecture leaves nowhere to hide. Clean shadow gaps, flush stone junctions, and seamless ceiling planes require exacting engineering and on-site stewardship. We coordinate structural, civil, and mechanical disciplines so the built residence honours every line drawn in the studio.',
    heroImage: STUDIO_IMAGES.twilightPavilion,
    secondaryImage: STUDIO_IMAGES.heroVilla,
    detailImage: STUDIO_IMAGES.architectureDetail,
    layoutVariant: 'monolith-wide',
    capabilities: [
      'New villa construction',
      'Structural and civil works',
      'Engineering coordination',
      'MEP coordination',
      'Construction execution',
      'Contractor coordination',
      'Site supervision',
      'Finishing works',
      'Quality control',
    ],
    processHighlights: [
      {
        stage: 'Enabling & Substructure',
        detail: 'Excavation, shoring, waterproofing, and precision structural framing.',
      },
      {
        stage: 'MEP & Envelope Integration',
        detail: 'Concealed climate, acoustic, lighting, and minimal-profile glazing systems.',
      },
      {
        stage: 'Architectural Finishing',
        detail: 'Large-format stone cladding, lime plastering, and multi-stage quality inspections.',
      },
    ],
    relatedProjectSlugs: ['villa-072', 'villa-104'],
  },
  {
    number: '03',
    slug: 'interior-architecture-and-design',
    title: 'Interior Architecture & Interior Design',
    shortTitle: 'Interiors',
    tagline: 'Tactile interiors composed around warmth, silence, and light.',
    summary:
      'Spatial layouts, architectural joinery, kitchens, bathrooms, lighting schemes, and natural surface palettes.',
    editorialIntro:
      'Because our interior architects work alongside our exterior studio from day one, indoor spaces never feel applied after the fact. We sculpt natural stone bathrooms, monolithic kitchens, concealed lighting coves, and warm oak millwork into a single quiet visual language.',
    heroImage: STUDIO_IMAGES.interiorLiving,
    secondaryImage: STUDIO_IMAGES.architectureDetail,
    detailImage: STUDIO_IMAGES.bespokeFurniture,
    layoutVariant: 'editorial-asymmetric',
    capabilities: [
      'Interior architecture',
      'Interior layouts',
      'Kitchen design',
      'Bathroom design',
      'Ceiling and flooring',
      'Lighting design',
      'Joinery',
      'Wall treatments',
      'Material selection',
      'Interior visualisation',
    ],
    processHighlights: [
      {
        stage: 'Spatial Choreography',
        detail: 'Aligning sightlines, room proportions, and circulation with architectural openings.',
      },
      {
        stage: 'Material & Lighting Palette',
        detail: 'Pairing honed limestone, pale timber, bronze hardware, and layered ambient illumination.',
      },
      {
        stage: 'Detailed Joinery Packages',
        detail: 'Millimetre-level shop drawings for kitchens, wardrobes, stone vanities, and wall panelling.',
      },
    ],
    relatedProjectSlugs: ['villa-072', 'villa-019'],
  },
  {
    number: '04',
    slug: 'bespoke-furniture-and-ffe',
    title: 'Bespoke Furniture & FF&E',
    shortTitle: 'Bespoke Furniture',
    tagline: 'Tailored pieces crafted exclusively for the architecture they inhabit.',
    summary:
      'Custom-designed tables, upholstery, cabinetry, lighting fixtures, art curation, and final placement.',
    editorialIntro:
      'Off-the-shelf furniture rarely matches the scale of a custom-built villa. We design, manufacture, and procure bespoke furniture, sculptural stone tables, tailored upholstery, wardrobes, and curated objects—proportioning every silhouette to the exact room it anchors.',
    heroImage: STUDIO_IMAGES.bespokeFurniture,
    secondaryImage: STUDIO_IMAGES.interiorLiving,
    detailImage: STUDIO_IMAGES.architectureDetail,
    layoutVariant: 'split-offset',
    capabilities: [
      'Custom furniture design',
      'Furniture manufacturing',
      'Furniture procurement',
      'Upholstery',
      'Custom cabinetry',
      'Wardrobes',
      'Beds and tables',
      'Lighting fixtures',
      'Art curation',
      'Rugs and accessories',
      'Furniture installation',
    ],
    processHighlights: [
      {
        stage: 'Bespoke Specification',
        detail: 'Designing custom pieces and sourcing artisanal textiles, stones, and timber veneers.',
      },
      {
        stage: 'Workshop Fabrication',
        detail: 'Overseeing joiners, stonemasons, and upholsterers through prototyping and sampling.',
      },
      {
        stage: 'White-Glove Installation',
        detail: 'Logistics coordination, placement, styling, and lighting calibration on site.',
      },
    ],
    relatedProjectSlugs: ['villa-019', 'villa-072'],
  },
  {
    number: '05',
    slug: 'landscape-and-outdoor-living',
    title: 'Landscape & Outdoor Living',
    shortTitle: 'Landscape',
    tagline: 'Private outdoor sanctuaries conceived as extensions of the home.',
    summary:
      'Architectural gardens, reflecting pools, shaded pergolas, sunken lounges, outdoor kitchens, and subtle evening lighting.',
    editorialIntro:
      'A villa is experienced equally outside its glass walls. We choreograph still mirror pools, mature olive and desert-adapted planting, shaded timber pergolas, and sunken travertine lounges that shift naturally from sunlit mornings to calm candlelit evenings.',
    heroImage: STUDIO_IMAGES.courtyardPool,
    secondaryImage: STUDIO_IMAGES.heroVilla,
    detailImage: STUDIO_IMAGES.twilightPavilion,
    layoutVariant: 'monolith-wide',
    capabilities: [
      'Landscape design',
      'Garden planning',
      'Outdoor furniture',
      'Poolside environments',
      'Outdoor lighting',
      'Terraces',
      'Patios',
      'Outdoor kitchens',
    ],
    processHighlights: [
      {
        stage: 'Microclimate & Planting',
        detail: 'Selecting sculptural, resilient botanical species arranged for shade, privacy, and fragrance.',
      },
      {
        stage: 'Water & Hardscape',
        detail: 'Integrating infinity edges, travertine terraces, outdoor kitchens, and sunken seating.',
      },
      {
        stage: 'Evening Atmosphere',
        detail: 'Designing low-glare architectural landscape lighting to reveal texture after dusk.',
      },
    ],
    relatedProjectSlugs: ['villa-072', 'villa-084'],
  },
  {
    number: '06',
    slug: 'project-and-development-management',
    title: 'Project & Development Management',
    shortTitle: 'Development',
    tagline: 'One accountable partner guiding programme, budget, and craft.',
    summary:
      'End-to-end planning, cost control, contractor alignment, international procurement, and transparent reporting.',
    editorialIntro:
      'Creating a private residence involves hundreds of specialists, suppliers, and technical milestones. MER acts as your single point of leadership—protecting timelines, managing procurement and budgets with clarity, and maintaining uncompromising standards from first excavation to final inspection.',
    heroImage: STUDIO_IMAGES.architectureDetail,
    secondaryImage: STUDIO_IMAGES.twilightPavilion,
    detailImage: STUDIO_IMAGES.interiorLiving,
    layoutVariant: 'editorial-asymmetric',
    capabilities: [
      'Project planning',
      'Budget management',
      'Timeline management',
      'Contractor coordination',
      'Supplier management',
      'Procurement',
      'Site supervision',
      'Progress reporting',
      'Quality assurance',
      'Project coordination',
    ],
    processHighlights: [
      {
        stage: 'Programme & Cost Framework',
        detail: 'Establishing realistic schedules, milestone budgets, and procurement lead times upfront.',
      },
      {
        stage: 'Unified Coordination',
        detail: 'Aligning consultants, specialist fabricators, and site teams under a single studio vision.',
      },
      {
        stage: 'Transparent Reporting',
        detail: 'Structured progress updates, site audits, and quality sign-offs at every phase.',
      },
    ],
    relatedProjectSlugs: ['villa-084', 'villa-104'],
  },
  {
    number: '07',
    slug: 'turnkey-delivery-and-handover',
    title: 'Turnkey Delivery & Handover',
    shortTitle: 'Turnkey Handover',
    tagline: 'From an empty plot to a residence ready to be lived in.',
    summary:
      'Complete finishing, furniture and lighting installation, interior styling, snagging, and quiet post-completion care.',
    editorialIntro:
      'Handover is not simply the end of construction—it is the moment a home comes alive. Before we hand over the keys, every luminaire is aimed, every bespoke table and linen is placed, every technical system is commissioned, and every surface is inspected to studio standard.',
    heroImage: STUDIO_IMAGES.interiorLiving,
    secondaryImage: STUDIO_IMAGES.bespokeFurniture,
    detailImage: STUDIO_IMAGES.courtyardPool,
    layoutVariant: 'split-offset',
    capabilities: [
      'Final finishing',
      'Furniture installation',
      'Lighting installation',
      'Interior styling',
      'Art and accessories',
      'Final inspection',
      'Snagging coordination',
      'Quality checks',
      'Final preparation',
      'Complete villa handover',
      'Post-completion support',
    ],
    processHighlights: [
      {
        stage: 'Installation & Styling',
        detail: 'Placing bespoke furniture, rugs, artworks, drapery, and architectural objects.',
      },
      {
        stage: 'Commissioning & Snagging',
        detail: 'Exhaustive multi-point technical, surface, and smart-home quality checks.',
      },
      {
        stage: 'Key Handover & Care',
        detail: 'Personalised walkthrough, complete home dossier, and ongoing post-completion support.',
      },
    ],
    relatedProjectSlugs: ['villa-072', 'villa-019'],
  },
];

export const DEVELOPMENT_PROCESS = [
  {
    number: '01',
    title: 'Discover',
    summary: 'Understanding your vision, site context, and how you wish to live.',
    detail:
      'Every commission starts with listening. We examine the plot, architectural aspirations, lifestyle cadence, and investment parameters to build a clear foundational brief.',
  },
  {
    number: '02',
    title: 'Concept',
    summary: 'Developing the architectural direction and spatial identity.',
    detail:
      'We shape initial volumes, orientation, natural light flow, and exterior-to-interior relationships, establishing an unmistakable architectural presence.',
  },
  {
    number: '03',
    title: 'Design',
    summary: 'Creating the complete architectural, interior, and landscape design.',
    detail:
      'Architecture, interior architecture, bespoke joinery, lighting, and gardens are resolved together in full technical detail—ensuring visual continuity across every threshold.',
  },
  {
    number: '04',
    title: 'Build',
    summary: 'Executing construction and engineering with quiet precision.',
    detail:
      'Our management and site teams coordinate structural works, concealed building systems, and artisanal stone and timber finishes under strict quality oversight.',
  },
  {
    number: '05',
    title: 'Curate',
    summary: 'Designing and crafting bespoke furniture, materials, and finishes.',
    detail:
      'Custom tables, upholstered seating, cabinetry, sculptural lighting, rugs, and artworks are fabricated and assembled exclusively to suit the proportions of the home.',
  },
  {
    number: '06',
    title: 'Deliver',
    summary: 'Final installation, styling, commissioning, and turnkey handover.',
    detail:
      'Every detail is inspected, styled, and tested before we welcome you into a serene, fully furnished residence ready for immediate living.',
  },
] as const;

export function getServiceBySlug(slug: string): ServiceItem | undefined {
  return SERVICES.find((s) => s.slug === slug);
}
