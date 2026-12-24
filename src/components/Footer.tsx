import { Link } from 'react-router-dom';
import { STUDIO_CONTACT } from '../config/media';
import { BrandLogo } from './BrandLogo';

const FOOTER_SERVICES = [
  { title: 'Architecture & Design', slug: 'architecture-and-design' },
  { title: 'Villa Construction', slug: 'villa-construction' },
  { title: 'Bespoke Furniture', slug: 'bespoke-furniture-and-ffe' },
  { title: 'Turnkey Delivery & Handover', slug: 'turnkey-delivery-and-handover' },
];

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-[#742A3A]/35 bg-[#0F0D0D] text-[#E8E4DD]">
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12 py-10 lg:py-12">
        <div className="flex flex-col gap-8 lg:flex-row lg:items-center lg:justify-between pb-8 border-b border-white/10">
          {/* Brand */}
          <Link
            to="/"
            aria-label="MER by Jamoka — Home"
            className="inline-flex items-center shrink-0 transition-opacity hover:opacity-85"
          >
            <BrandLogo className="h-28 sm:h-[134px] w-auto object-contain" />
          </Link>

          {/* Selected Services Only */}
          <nav
            aria-label="Footer services"
            className="flex flex-wrap items-center gap-x-7 gap-y-2.5 text-xs tracking-[0.06em] text-[#B8B1A9]"
          >
            {FOOTER_SERVICES.map((service) => (
              <Link
                key={service.slug}
                to={`/services/${service.slug}`}
                className="hover:text-[#F7F5F2] transition-colors whitespace-nowrap"
              >
                {service.title}
              </Link>
            ))}
          </nav>

          {/* Direct Contact */}
          <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-xs text-[#B8B1A9]">
            <a
              href={`mailto:${STUDIO_CONTACT.email}`}
              className="hover:text-[#F7F5F2] transition-colors whitespace-nowrap"
            >
              {STUDIO_CONTACT.email}
            </a>
            <span aria-hidden="true" className="text-[#742A3A]">·</span>
            <Link
              to="/contact"
              className="text-[#D07E8F] hover:text-white transition-colors uppercase tracking-[0.12em] whitespace-nowrap"
            >
              Contact
            </Link>
          </div>
        </div>

        <div className="flex flex-col gap-3 pt-6 text-[11px] text-[#9E968E] sm:flex-row sm:items-center sm:justify-between">
          <p>© {year} MER by Jamoka. All rights reserved.</p>
          <div className="flex items-center gap-5">
            <a
              href={STUDIO_CONTACT.instagramHref}
              target="_blank"
              rel="noreferrer"
              className="hover:text-[#F7F5F2] transition-colors"
            >
              Instagram
            </a>
            <a
              href={STUDIO_CONTACT.linkedinHref}
              target="_blank"
              rel="noreferrer"
              className="hover:text-[#F7F5F2] transition-colors"
            >
              LinkedIn
            </a>
            <a
              href={STUDIO_CONTACT.whatsappHref}
              target="_blank"
              rel="noreferrer"
              className="hover:text-[#F7F5F2] transition-colors"
            >
              WhatsApp
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
