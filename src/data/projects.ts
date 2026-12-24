import { STUDIO_IMAGES } from '../config/media';

export type ProjectStatus = 'Concept' | 'In Development' | 'Under Construction' | 'Completed';

export type ProjectCategory =
  | 'Turnkey Villa'
  | 'Architecture & Interiors'
  | 'Bespoke Residence';

export interface MaterialSwatch {
  name: string;
  origin: string;
  hex: string;
}

export interface ProjectGalleryItem {
  src: string;
  caption: string;
  aspect: 'wide' | 'standard' | 'tall';
}

export interface ProjectItem {
  slug: string;
  code: string;
  name: string;
  location: string;
  category: ProjectCategory;
  status: ProjectStatus;
  year: string;
  featured: boolean;
  tagline: string;
  overview: string;
  architecturalConcept: string;
  exteriorDesign: string;
  interiorDesign: string;
  furnitureAndFinishes: string;
  heroImage: string;
  secondaryImage: string;
  gallery: ProjectGalleryItem[];
  materials: MaterialSwatch[];
  specifications: {
    label: string;
    value: string;
  }[];
  scope: string[];
}

/**
 * Configurable Portfolio Registry — MER by Jamoka
 *
 * Villa 072 reflects the MER prototype reference (?villa=072).
 * Additional entries are structured studio concepts/developments clearly labelled by
 * status ("Concept", "In Development", "Under Construction") with no invented client names
 * or fabricated completion claims. Add or update residences directly in this array.
 */
export const PROJECTS: ProjectItem[] = [
  {
    slug: 'villa-072',
    code: '072',
    name: 'Villa 072',
    location: 'Dubai, UAE',
    category: 'Turnkey Villa',
    status: 'In Development',
    year: '2026',
    featured: true,
    tagline: 'Horizontal travertine planes poised over still water and coastal light.',
    overview:
      'Villa 072 embodies the complete MER by Jamoka philosophy—uniting sculptural contemporary architecture, serene double-height interiors, bespoke furniture, and private landscaped courtyards under a single studio vision.',
    architecturalConcept:
      'Conceived as two interlocking horizontal pavilions, the residence extends deep cantilevered travertine roof planes to shelter expansive floor-to-ceiling glazing from direct sun while framing uninterrupted views across the reflecting pool.',
    exteriorDesign:
      'Honed vein-cut travertine limestone meets pale oak soffits and minimal-profile dark bronze glazing. Mature olive trees, textured stone walkways, and an infinity water edge dissolve the boundary between architecture and garden.',
    interiorDesign:
      'Inside, a calm double-height living gallery balances natural limewashed walls with large-format limestone flooring and bespoke oak architectural joinery, allowing natural daylight to trace quiet geometry across every room.',
    furnitureAndFinishes:
      'Every primary piece is custom-proportioned by MER—including a monolithic honed travertine coffee table, tailored linen modular seating, fluted smoked-oak dining cabinetry, and subtle matte burgundy ceramic accents.',
    heroImage: STUDIO_IMAGES.heroVilla,
    secondaryImage: STUDIO_IMAGES.interiorLiving,
    gallery: [
      {
        src: STUDIO_IMAGES.heroVilla,
        caption: 'South-west façade and cantilevered travertine canopy at golden hour.',
        aspect: 'wide',
      },
      {
        src: STUDIO_IMAGES.interiorLiving,
        caption: 'Double-height main living pavilion opening directly onto the garden terrace.',
        aspect: 'standard',
      },
      {
        src: STUDIO_IMAGES.architectureDetail,
        caption: 'Skylit gallery corridor and floating monolithic travertine staircase.',
        aspect: 'tall',
      },
      {
        src: STUDIO_IMAGES.courtyardPool,
        caption: 'Sunken poolside lounge, timber pergola, and serene reflecting pool.',
        aspect: 'wide',
      },
      {
        src: STUDIO_IMAGES.bespokeFurniture,
        caption: 'Custom smoked oak dining table on sculpted travertine plinths.',
        aspect: 'standard',
      },
    ],
    materials: [
      { name: 'Honed Roman Travertine', origin: 'Façade & Floors', hex: '#D8CFC2' },
      { name: 'Warm Lime Plaster', origin: 'Interior Walls', hex: '#EDE8E0' },
      { name: 'Pale Brushed Oak', origin: 'Joinery & Soffits', hex: '#B99F82' },
      { name: 'Patinated Dark Bronze', origin: 'Glazing & Hardware', hex: '#433B34' },
      { name: 'MER Deep Burgundy', origin: 'Curated Ceramic & Textile Accent', hex: '#742A3A' },
    ],
    specifications: [
      { label: 'Residence Reference', value: 'Villa 072' },
      { label: 'Delivery Scope', value: 'Full Turnkey Development' },
      { label: 'Architectural Levels', value: 'Ground + First + Courtyard' },
      { label: 'Primary Envelope', value: 'Honed Travertine & Minimal Glazing' },
      { label: 'Status', value: 'In Development' },
    ],
    scope: [
      'Architecture & Design',
      'Villa Construction',
      'Interior Architecture',
      'Bespoke Furniture & FF&E',
      'Landscape & Outdoor Living',
      'Turnkey Handover',
    ],
  },
  {
    slug: 'villa-084',
    code: '084',
    name: 'Villa 084',
    location: 'Dubai, UAE',
    category: 'Architecture & Interiors',
    status: 'Under Construction',
    year: '2026',
    featured: true,
    tagline: 'A quiet nocturnal pavilion anchored by dark water and warm concealed light.',
    overview:
      'Designed for privacy and evening calm, Villa 084 pairs board-formed architectural stone volumes with a tranquil dark-bottom mirror pool and warm-lit glass living quarters.',
    architecturalConcept:
      'Strong horizontal slab geometry creates deep recessed terraces that screen neighbouring views while opening the ground-floor reception spaces entirely to the private garden.',
    exteriorDesign:
      'Textured natural limestone blocks and architectural concrete slabs are washed with concealed warm linear lighting after dusk, creating a calm architectural lantern reflected across the lap pool.',
    interiorDesign:
      'Interiors favour warm tactile serenity: smoked oak panelling, continuous micro-cement and travertine floors, and acoustic plaster ceilings with zero visible fixture clutter.',
    furnitureAndFinishes:
      'Bespoke low-slung upholstery in raw oatmeal wool and linen pairs with sculpted stone plinths, bronze floor lamps, and tailored floor-to-ceiling dressing suites.',
    heroImage: STUDIO_IMAGES.twilightPavilion,
    secondaryImage: STUDIO_IMAGES.bespokeFurniture,
    gallery: [
      {
        src: STUDIO_IMAGES.twilightPavilion,
        caption: 'Twilight elevation with recessed warm architectural facade illumination.',
        aspect: 'wide',
      },
      {
        src: STUDIO_IMAGES.bespokeFurniture,
        caption: 'Private dining salon with fluted smoked timber cabinetry and stone console.',
        aspect: 'standard',
      },
      {
        src: STUDIO_IMAGES.architectureDetail,
        caption: 'Vertical circulation atrium lit by an overhead architectural skylight.',
        aspect: 'tall',
      },
    ],
    materials: [
      { name: 'Split-Faced Limestone', origin: 'Exterior Volumes', hex: '#C6BEB2' },
      { name: 'Smoked European Oak', origin: 'Cabinetry & Millwork', hex: '#5D4A3A' },
      { name: 'Architectural Concrete', origin: 'Cantilevered Slabs', hex: '#9E9A94' },
      { name: 'Basalt Pool Stone', origin: 'Reflecting Pool', hex: '#2B2B2B' },
    ],
    specifications: [
      { label: 'Residence Reference', value: 'Villa 084' },
      { label: 'Delivery Scope', value: 'Architecture, Build & Interiors' },
      { label: 'Water Feature', value: 'Dark Mirror Lap Pool' },
      { label: 'Primary Envelope', value: 'Natural Limestone & Architectural Concrete' },
      { label: 'Status', value: 'Under Construction' },
    ],
    scope: [
      'Architecture & Design',
      'Villa Construction',
      'Interior Architecture',
      'Project & Development Management',
    ],
  },
  {
    slug: 'villa-019',
    code: '019',
    name: 'Villa 019',
    location: 'Coastal Sanctuary',
    category: 'Bespoke Residence',
    status: 'Concept',
    year: '2026',
    featured: true,
    tagline: 'Sunlit courtyard living composed around a slatted cedar pergola and travertine terrace.',
    overview:
      'Villa 019 explores low-slung coastal minimalism—organising every living suite around a central sunken poolside lounge, dappled timber shade, and breezy indoor-outdoor galleries.',
    architecturalConcept:
      'Inspired by quiet Mediterranean courtyards and Nordic material restraint, the plan wraps gently around the garden so every room receives soft cross-ventilation and filtered daylight.',
    exteriorDesign:
      'Expansive honed travertine terraces transition smoothly into a sunken conversation pit and shaded cedar pergola, bordered by sculptural olive trees and native coastal grasses.',
    interiorDesign:
      'Open-span living and dining rooms dissolve into the terrace through full-height pocket sliding glass, framed in warm plaster, pale timber rafters, and natural woven textures.',
    furnitureAndFinishes:
      'Custom outdoor seating in weather-resilient oatmeal linen, monolithic stone tables, hand-knotted wool rugs, and bespoke ceramic vessels anchor the tactile interior language.',
    heroImage: STUDIO_IMAGES.courtyardPool,
    secondaryImage: STUDIO_IMAGES.interiorLiving,
    gallery: [
      {
        src: STUDIO_IMAGES.courtyardPool,
        caption: 'Cedar pergola, sunken travertine lounge, and coastal horizon pool.',
        aspect: 'wide',
      },
      {
        src: STUDIO_IMAGES.interiorLiving,
        caption: 'Sunlit living gallery connecting interior lounge to olive garden.',
        aspect: 'standard',
      },
      {
        src: STUDIO_IMAGES.heroVilla,
        caption: 'Late-afternoon elevation overlooking the coastline.',
        aspect: 'wide',
      },
    ],
    materials: [
      { name: 'Natural Cedar Timber', origin: 'Pergola & Shading', hex: '#A57E5B' },
      { name: 'Sandblasted Travertine', origin: 'Terrace & Pool Deck', hex: '#DDD3C2' },
      { name: 'Raw Oatmeal Linen', origin: 'Bespoke Upholstery', hex: '#E6DFD3' },
      { name: 'Matte Plaster Ivory', origin: 'Interior Envelope', hex: '#F3EFE9' },
    ],
    specifications: [
      { label: 'Residence Reference', value: 'Villa 019' },
      { label: 'Delivery Scope', value: 'Concept, Interiors & Landscape' },
      { label: 'Outdoor Architecture', value: 'Sunken Lounge & Cedar Pergola' },
      { label: 'Primary Palette', value: 'Travertine, Cedar & Linen' },
      { label: 'Status', value: 'Concept' },
    ],
    scope: [
      'Architecture & Design',
      'Interior Architecture',
      'Bespoke Furniture & FF&E',
      'Landscape & Outdoor Living',
    ],
  },
  {
    slug: 'villa-104',
    code: '104',
    name: 'Villa 104',
    location: 'Private Estate',
    category: 'Turnkey Villa',
    status: 'Concept',
    year: '2026',
    featured: false,
    tagline: 'Sculptural vertical light, monolithic stone stairs, and museum-like stillness.',
    overview:
      'Conceived as an introspective architectural retreat, Villa 104 focuses on vertical light wells, raw travertine joinery, and private gallery-like living quarters tailored for contemporary art and quiet family life.',
    architecturalConcept:
      'An overhead central skylight organises the entire plan, casting shifting architectural shadows across floating stone steps and calm lime-plastered circulation volumes.',
    exteriorDesign:
      'Restrained monolithic stone walls establish complete street-side privacy while opening generously to an internal courtyard garden and reflecting water court.',
    interiorDesign:
      'Minimal junctions, floor-to-ceiling concealed doors, and monolithic travertine blocks create a serene backdrop for tailored oak furniture and curated sculptural objects.',
    furnitureAndFinishes:
      'Bespoke dining and living collections crafted in smoked walnut, bouclé, honed limestone, and brushed bronze hardware.',
    heroImage: STUDIO_IMAGES.bespokeFurniture,
    secondaryImage: STUDIO_IMAGES.architectureDetail,
    gallery: [
      {
        src: STUDIO_IMAGES.architectureDetail,
        caption: 'Central skylit gallery with floating monolithic stone staircase.',
        aspect: 'tall',
      },
      {
        src: STUDIO_IMAGES.bespokeFurniture,
        caption: 'Bespoke dining suite and fluted wood architectural wall.',
        aspect: 'standard',
      },
      {
        src: STUDIO_IMAGES.twilightPavilion,
        caption: 'Evening perspective from the private landscaped garden.',
        aspect: 'wide',
      },
    ],
    materials: [
      { name: 'Monolithic Travertine', origin: 'Staircase & Plinths', hex: '#D4C8B8' },
      { name: 'Fluted Smoked Oak', origin: 'Full-Height Millwork', hex: '#594537' },
      { name: 'Hand-Trowelled Plaster', origin: 'Gallery Walls', hex: '#EBE5DC' },
      { name: 'Natural Bouclé', origin: 'Bespoke Dining Seating', hex: '#F1ECE4' },
    ],
    specifications: [
      { label: 'Residence Reference', value: 'Villa 104' },
      { label: 'Delivery Scope', value: 'Turnkey Design & Build' },
      { label: 'Signature Feature', value: 'Skylit Floating Stone Gallery' },
      { label: 'Status', value: 'Concept' },
    ],
    scope: [
      'Architecture & Design',
      'Interior Architecture',
      'Bespoke Furniture & FF&E',
      'Turnkey Handover',
    ],
  },
];

export function getProjectBySlug(slug: string): ProjectItem | undefined {
  return PROJECTS.find((p) => p.slug === slug);
}

export function getProjectByCode(code: string): ProjectItem | undefined {
  return PROJECTS.find((p) => p.code === code);
}
