import { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { ArrowUpRight, ChevronDown } from 'lucide-react';
import { SERVICES } from '../data/services';
import { STUDIO_CONTACT } from '../config/media';
import { BrandLogo } from './BrandLogo';

interface HeaderProps {
  transparentOverHero?: boolean;
}

export function Header({ transparentOverHero = false }: HeaderProps) {
  const location = useLocation();
  const prefersReduced = useReducedMotion();
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [servicesExpanded, setServicesExpanded] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setMenuOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setMenuOpen(false);
      }
    };
    document.addEventListener('keydown', onKeyDown);
    return () => document.removeEventListener('keydown', onKeyDown);
  }, []);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [menuOpen]);

  const hideLogo = scrolled && !menuOpen;

  const isActive = (path: string) =>
    path === '/' ? location.pathname === '/' : location.pathname.startsWith(path);

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-colors duration-300 text-[#F7F5F2] ${
          menuOpen
            ? 'bg-[#141211]/95 backdrop-blur-md border-b border-[#742A3A]/35'
            : 'bg-transparent border-b border-transparent pointer-events-none'
        }`}
      >
        <div className="mx-auto grid h-[96px] md:h-[124px] max-w-[1440px] grid-cols-[1fr_auto_1fr] items-center gap-2 sm:gap-4 px-4 sm:px-8 lg:px-12">
          {/* Left: Enquire on mobile (balances centered logo); empty spacer on desktop */}
          <div className="justify-self-start flex items-center pointer-events-auto">
            <Link
              to="/contact"
              className="inline-flex md:hidden items-center justify-center bg-[#742A3A] px-3 py-2 text-[11px] font-medium tracking-[0.12em] uppercase text-white transition-colors duration-200 hover:bg-[#8B3447] whitespace-nowrap shrink-0"
            >
              Enquire
            </Link>
          </div>

          {/* Center: Official MER BY JAMOKA Logo — dead-center on mobile & desktop, fades out smoothly on scroll */}
          <Link
            to="/"
            aria-label="MER by Jamoka — Home"
            tabIndex={hideLogo ? -1 : 0}
            aria-hidden={hideLogo}
            className={`justify-self-center inline-flex items-center shrink-0 transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] ${
              hideLogo
                ? 'opacity-0 -translate-y-2 pointer-events-none'
                : 'opacity-100 translate-y-0 pointer-events-auto hover:opacity-85'
            }`}
          >
            <BrandLogo
              priority
              className="h-20 sm:h-[96px] md:h-[108px] w-auto object-contain"
            />
          </Link>

          {/* Right: Desktop Enquire + 3-line menu trigger on the very right */}
          <div className="justify-self-end flex items-center gap-2.5 sm:gap-5 shrink-0 pointer-events-auto">
            <Link
              to="/contact"
              className="hidden md:inline-flex items-center justify-center bg-[#742A3A] px-5 py-2.5 text-xs font-medium tracking-[0.14em] uppercase text-white transition-colors duration-200 hover:bg-[#8B3447] whitespace-nowrap shrink-0"
            >
              Enquire
            </Link>

            <button
              type="button"
              onClick={() => setMenuOpen((prev) => !prev)}
              aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={menuOpen}
              className="group inline-flex h-11 w-11 flex-col items-center justify-center gap-[5px] text-[#F7F5F2] transition-opacity hover:opacity-80 cursor-pointer shrink-0"
            >
              <span
                className={`block h-[1.5px] w-6 bg-current transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] ${
                  menuOpen ? 'translate-y-[6.5px] rotate-45' : ''
                }`}
              />
              <span
                className={`block h-[1.5px] w-6 bg-current transition-opacity duration-200 ${
                  menuOpen ? 'opacity-0' : 'opacity-100'
                }`}
              />
              <span
                className={`block h-[1.5px] w-6 bg-current transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] ${
                  menuOpen ? '-translate-y-[6.5px] -rotate-45' : ''
                }`}
              />
            </button>
          </div>
        </div>
      </header>

      {/* Full-screen architectural navigation menu overlay (desktop & mobile) */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={prefersReduced ? { opacity: 1 } : { opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={prefersReduced ? { opacity: 0 } : { opacity: 0 }}
            transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
            className="fixed inset-0 z-40 overflow-y-auto bg-[#120F10]/98 backdrop-blur-md text-[#F7F5F2]"
          >
            <div className="mx-auto flex min-h-full max-w-[1440px] flex-col justify-between px-5 sm:px-8 lg:px-12 pt-28 pb-12">
              <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
                {/* Primary Navigation Links */}
                <nav
                  aria-label="Primary navigation"
                  className="lg:col-span-7 flex flex-col divide-y divide-white/10"
                >
                  <Link
                    to="/"
                    className={`py-5 font-serif text-4xl sm:text-5xl font-light tracking-tight transition-colors ${
                      isActive('/') ? 'text-[#D07E8F]' : 'text-[#F7F5F2] hover:text-[#D07E8F]'
                    }`}
                  >
                    Home
                  </Link>
                  <Link
                    to="/about"
                    className={`py-5 font-serif text-4xl sm:text-5xl font-light tracking-tight transition-colors ${
                      isActive('/about') ? 'text-[#D07E8F]' : 'text-[#F7F5F2] hover:text-[#D07E8F]'
                    }`}
                  >
                    About
                  </Link>

                  <div className="py-5">
                    <button
                      type="button"
                      onClick={() => setServicesExpanded((prev) => !prev)}
                      className={`flex w-full items-center justify-between font-serif text-4xl sm:text-5xl font-light tracking-tight text-left cursor-pointer transition-colors ${
                        isActive('/services')
                          ? 'text-[#D07E8F]'
                          : 'text-[#F7F5F2] hover:text-[#D07E8F]'
                      }`}
                    >
                      <span>Services</span>
                      <ChevronDown
                        className={`h-6 w-6 text-[#B8B1A9] transition-transform duration-200 ${
                          servicesExpanded ? 'rotate-180' : ''
                        }`}
                      />
                    </button>
                    <AnimatePresence>
                      {servicesExpanded && (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: 'auto', opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.25 }}
                          className="overflow-hidden"
                        >
                          <div className="mt-5 grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-2.5 pl-1">
                            <Link
                              to="/services"
                              className="py-1 text-sm font-medium text-[#D07E8F] hover:text-white transition-colors sm:col-span-2"
                            >
                              All Services Overview
                            </Link>
                            {SERVICES.map((service) => (
                              <Link
                                key={service.slug}
                                to={`/services/${service.slug}`}
                                className="flex items-baseline gap-3 py-1.5 text-sm text-[#E8E4DD] hover:text-[#D07E8F] transition-colors"
                              >
                                <span className="text-xs tabular-nums text-[#9E968E]">
                                  {service.number}.
                                </span>
                                <span>{service.title}</span>
                              </Link>
                            ))}
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>

                  <Link
                    to="/projects"
                    className={`py-5 font-serif text-4xl sm:text-5xl font-light tracking-tight transition-colors ${
                      isActive('/projects')
                        ? 'text-[#D07E8F]'
                        : 'text-[#F7F5F2] hover:text-[#D07E8F]'
                    }`}
                  >
                    Projects
                  </Link>
                  <Link
                    to="/contact"
                    className={`py-5 font-serif text-4xl sm:text-5xl font-light tracking-tight transition-colors ${
                      isActive('/contact')
                        ? 'text-[#D07E8F]'
                        : 'text-[#F7F5F2] hover:text-[#D07E8F]'
                    }`}
                  >
                    Contact
                  </Link>
                </nav>

                {/* Studio Info & Direct Enquiry */}
                <div className="lg:col-span-4 lg:col-start-9 flex flex-col justify-end space-y-8 border-t border-white/10 pt-8 lg:border-t-0 lg:pt-0">
                  <div className="space-y-3">
                    <p className="text-xs tracking-[0.18em] uppercase text-[#D07E8F]">
                      Private Studio
                    </p>
                    <p className="font-serif text-2xl font-light text-[#E8E4DD] leading-snug">
                      Architecture, villa development, interior design, and bespoke furniture.
                    </p>
                  </div>

                  <div className="space-y-2 text-sm text-[#B8B1A9]">
                    <a
                      href={`mailto:${STUDIO_CONTACT.email}`}
                      className="block hover:text-white transition-colors"
                    >
                      {STUDIO_CONTACT.email}
                    </a>
                    <a
                      href={STUDIO_CONTACT.phoneHref}
                      className="block hover:text-white transition-colors tabular-nums"
                    >
                      {STUDIO_CONTACT.phoneDisplay}
                    </a>
                    <p className="text-[#9E968E]">{STUDIO_CONTACT.location}</p>
                  </div>

                  <div>
                    <Link
                      to="/contact"
                      className="inline-flex min-h-[48px] w-full sm:w-auto items-center justify-center gap-2.5 bg-[#742A3A] px-7 py-3 text-xs font-medium tracking-[0.16em] uppercase text-white transition-colors hover:bg-[#8B3447]"
                    >
                      <span>Start Your Project</span>
                      <ArrowUpRight className="h-4 w-4" />
                    </Link>
                  </div>
                </div>
              </div>

              <div className="mt-12 flex flex-wrap items-center justify-between gap-4 border-t border-white/10 pt-6 text-xs text-[#9E968E]">
                <p>We imagine it. We design it. We build it. We furnish it. You live it.</p>
                <div className="flex items-center gap-6 uppercase tracking-[0.12em]">
                  <a
                    href={STUDIO_CONTACT.instagramHref}
                    target="_blank"
                    rel="noreferrer"
                    className="hover:text-white transition-colors"
                  >
                    Instagram
                  </a>
                  <a
                    href={STUDIO_CONTACT.linkedinHref}
                    target="_blank"
                    rel="noreferrer"
                    className="hover:text-white transition-colors"
                  >
                    LinkedIn
                  </a>
                  <a
                    href={STUDIO_CONTACT.whatsappHref}
                    target="_blank"
                    rel="noreferrer"
                    className="hover:text-white transition-colors"
                  >
                    WhatsApp
                  </a>
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
