import { useEffect } from 'react';
import {
  BrowserRouter,
  Navigate,
  Route,
  Routes,
  useLocation,
  useNavigate,
} from 'react-router-dom';
import { AnimatePresence, motion, MotionConfig, useReducedMotion } from 'framer-motion';
import { Header } from './components/Header';
import { Footer } from './components/Footer';
import { HomePage } from './pages/HomePage';
import { AboutPage } from './pages/AboutPage';
import { ServicesPage } from './pages/ServicesPage';
import { ServiceDetailPage } from './pages/ServiceDetailPage';
import { ProjectsPage } from './pages/ProjectsPage';
import { ProjectDetailPage } from './pages/ProjectDetailPage';
import { ContactPage } from './pages/ContactPage';
import { getProjectByCode } from './data/projects';

function ScrollToTopAndDeepLink() {
  const { pathname, search } = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: 'auto' });
  }, [pathname]);

  // Support deep links from the original MER prototype format (e.g. /?villa=072)
  useEffect(() => {
    if (pathname === '/' && search) {
      const params = new URLSearchParams(search);
      const villaCode = params.get('villa');
      if (villaCode) {
        const matched = getProjectByCode(villaCode);
        if (matched) {
          navigate(`/projects/${matched.slug}`, { replace: true });
        }
      }
    }
  }, [pathname, search, navigate]);

  return null;
}

function AppShell() {
  const location = useLocation();
  const prefersReduced = useReducedMotion();

  const hasDarkHero =
    location.pathname === '/' ||
    (location.pathname.startsWith('/services/') && location.pathname !== '/services/') ||
    (location.pathname.startsWith('/projects/') && location.pathname !== '/projects/');

  return (
    <div className="flex min-h-screen flex-col bg-[#141211] text-[#F7F5F2]">
      <ScrollToTopAndDeepLink />
      <Header transparentOverHero={hasDarkHero} />

      <main className="flex-1">
        <AnimatePresence mode="wait">
          <motion.div
            key={location.pathname}
            initial={prefersReduced ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={prefersReduced ? { opacity: 1 } : { opacity: 0 }}
            transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
          >
            <Routes location={location}>
              <Route path="/" element={<HomePage />} />
              <Route path="/about" element={<AboutPage />} />
              <Route path="/about-us" element={<Navigate to="/about" replace />} />
              <Route path="/services" element={<ServicesPage />} />
              <Route path="/services/:slug" element={<ServiceDetailPage />} />
              <Route path="/projects" element={<ProjectsPage />} />
              <Route path="/projects/:slug" element={<ProjectDetailPage />} />
              <Route path="/contact" element={<ContactPage />} />
              <Route path="*" element={<Navigate to="/" replace />} />
            </Routes>
          </motion.div>
        </AnimatePresence>
      </main>

      <Footer />
    </div>
  );
}

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <BrowserRouter>
        <AppShell />
      </BrowserRouter>
    </MotionConfig>
  );
}
