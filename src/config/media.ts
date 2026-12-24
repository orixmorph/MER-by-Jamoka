/**
 * Centralized Media & Video Asset Configuration — MER by Jamoka
 *
 * HOW TO REPLACE THE HERO FILM WITH YOUR FINAL FOOTAGE:
 * 1. Export compressed H.264 MP4 files (ideally < 8MB desktop 1080p, < 4MB mobile 720p,
 *    encoded with `-movflags +faststart` and silent/no audio track).
 * 2. Replace `/public/videos/mer-hero-desktop.mp4` and `/public/videos/mer-hero-mobile.mp4`
 *    (or update `desktopSrc` / `mobileSrc` below to point to your CDN/Mux/Vimeo MP4 URL).
 * 3. Replace `poster` below with your preferred hero still frame.
 */

export const BRAND_LOGO_URL = 'https://ik.imagekit.io/rmkxamjbd/By%20Jamoka.png';

export const STUDIO_IMAGES = {
  heroVilla: '/src/assets/images/mer_hero_villa_1798100912194.jpg',
  interiorLiving: '/src/assets/images/mer_interior_living_1798100909938.jpg',
  bespokeFurniture: '/src/assets/images/mer_bespoke_furniture_1798100912786.jpg',
  courtyardPool: '/src/assets/images/mer_courtyard_pool_1798100913822.jpg',
  architectureDetail: '/src/assets/images/mer_architecture_detail_1798100913895.jpg',
  twilightPavilion: '/src/assets/images/mer_twilight_pavilion_1798100913263.jpg',
} as const;

export interface HeroVideoConfig {
  desktopSrc: string;
  mobileSrc: string;
  poster: string;
  caption: string;
  isStudioPlaceholderReel: boolean;
}

export const HERO_VIDEO_CONFIG: HeroVideoConfig = {
  desktopSrc: 'https://ik.imagekit.io/rmkxamjbd/de%20mer.mp4',
  mobileSrc: 'https://ik.imagekit.io/rmkxamjbd/de%20mer.mp4',
  poster: STUDIO_IMAGES.heroVilla,
  caption: 'MER by Jamoka — Architectural Film',
  isStudioPlaceholderReel: false,
};

export const STUDIO_CONTACT = {
  email: 'studio@merbyjamoka.com',
  phoneDisplay: '+971 4 000 0000',
  phoneHref: 'tel:+97140000000',
  whatsappNumber: '971500000000',
  whatsappHref:
    'https://wa.me/971500000000?text=Hello%20MER%20by%20Jamoka%2C%20I%20would%20like%20to%20discuss%20a%20private%20villa%20project.',
  location: 'Dubai, United Arab Emirates',
  instagramHref: 'https://instagram.com',
  linkedinHref: 'https://linkedin.com',
} as const;
