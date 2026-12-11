import { useCallback, useEffect, useRef, useState } from 'react';
import { AnimatePresence, MotionConfig, motion, useReducedMotion, useScroll, useSpring } from 'framer-motion';
import Lenis from 'lenis';
import ArchitectureDrawer from './components/ArchitectureDrawer';
import BentoAbout from './components/BentoAbout';
import ContactSection from './components/ContactSection';
import FloatingDockNav from './components/FloatingDockNav';
import HeroSection from './components/HeroSection';
import ProcessFaqSection from './components/ProcessFaqSection';
import ProjectsShowcase from './components/ProjectsShowcase';
import ServicesSection from './components/ServicesSection';
import { EMAIL_ADDRESS, GITHUB_URL, TELEGRAM_URL } from './data/portfolio';

const SECTION_IDS = ['hero', 'about', 'projects', 'services', 'process', 'contact'];

export default function App() {
  const prefersReduced = useReducedMotion();
  const lenisRef = useRef(null);

  const [isLight, setIsLight] = useState(() =>
    typeof document !== 'undefined' ? document.documentElement.classList.contains('light-mode') : false
  );
  const [activeSection, setActiveSection] = useState('hero');
  const [drawerProject, setDrawerProject] = useState(null);
  const [toast, setToast] = useState(null);
  const toastTimerRef = useRef(null);

  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 200, damping: 30, restDelta: 0.001 });

  // Desktop-only Lenis smooth wheel (mobile keeps 100% native touch scroll)
  useEffect(() => {
    if (prefersReduced) return undefined;
    if (!window.matchMedia('(pointer: fine)').matches) return undefined;

    const lenis = new Lenis({
      duration: 1.0,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
    });
    lenisRef.current = lenis;

    let rafId;
    function raf(time) {
      lenis.raf(time);
      rafId = requestAnimationFrame(raf);
    }
    rafId = requestAnimationFrame(raf);

    return () => {
      cancelAnimationFrame(rafId);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, [prefersReduced]);

  // Pause Lenis while Architecture Drawer is open
  useEffect(() => {
    if (!lenisRef.current) return;
    if (drawerProject) {
      lenisRef.current.stop();
    } else {
      lenisRef.current.start();
    }
  }, [drawerProject]);

  // Zero-thrash active section tracking via IntersectionObserver
  useEffect(() => {
    if (!('IntersectionObserver' in window)) return undefined;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            const id = entry.target.id;
            setActiveSection(id === 'process' ? 'services' : id);
          }
        }
      },
      { rootMargin: '-35% 0px -55% 0px', threshold: 0 }
    );

    SECTION_IDS.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  const navigateTo = useCallback((id) => {
    const target = document.getElementById(id);
    if (!target) return;
    if (lenisRef.current) {
      lenisRef.current.scrollTo(target, { offset: -84 });
    } else {
      target.scrollIntoView({ behavior: 'smooth' });
    }
  }, []);

  const toggleTheme = useCallback(() => {
    const next = !document.documentElement.classList.contains('light-mode');
    document.documentElement.classList.toggle('light-mode', next);
    localStorage.setItem('theme', next ? 'light' : 'dark');
    setIsLight(next);
  }, []);

  const notify = useCallback((message, isError = false) => {
    if (toastTimerRef.current) clearTimeout(toastTimerRef.current);
    setToast({ message, isError, id: Date.now() });
    toastTimerRef.current = setTimeout(() => setToast(null), 3200);
  }, []);

  const copyText = useCallback(
    async (text, label) => {
      try {
        await navigator.clipboard.writeText(text);
        notify(`${label} copied: ${text}`);
      } catch {
        notify(text);
      }
    },
    [notify]
  );

  return (
    <MotionConfig reducedMotion="user">
      <div className="relative min-h-screen">
        {/* Lightweight GPU Sunset Atmosphere (Pre-softened radial gradients, zero blur filter lag) */}
        <div className="pointer-events-none fixed inset-0 z-0 overflow-hidden" aria-hidden="true">
          <div
            className="absolute -right-28 -top-36 h-[min(640px,85vw)] w-[min(640px,85vw)] rounded-full"
            style={{
              background:
                'radial-gradient(circle, rgba(245, 158, 11, 0.16) 0%, rgba(234, 88, 12, 0.05) 38%, transparent 70%)',
            }}
          />
          <div
            className="absolute -left-36 bottom-[8%] h-[min(520px,75vw)] w-[min(520px,75vw)] rounded-full"
            style={{
              background: 'radial-gradient(circle, rgba(245, 158, 11, 0.11) 0%, rgba(245, 158, 11, 0.03) 40%, transparent 70%)',
            }}
          />
          <div
            className="absolute inset-0 opacity-25"
            style={{
              backgroundImage:
                'linear-gradient(to right, var(--border) 1px, transparent 1px), linear-gradient(to bottom, var(--border) 1px, transparent 1px)',
              backgroundSize: '64px 64px',
              maskImage: 'radial-gradient(ellipse 75% 55% at 50% 15%, #000 10%, transparent 80%)',
              WebkitMaskImage: 'radial-gradient(ellipse 75% 55% at 50% 15%, #000 10%, transparent 80%)',
            }}
          />
        </div>

        {/* Scroll Progress Bar */}
        <motion.div
          aria-hidden="true"
          style={{ scaleX, transformOrigin: '0%' }}
          className="fixed inset-x-0 top-0 z-[110] h-[2.5px] bg-gradient-to-r from-[var(--accent)] to-orange-400"
        />

        <FloatingDockNav
          activeSection={activeSection}
          isLight={isLight}
          onToggleTheme={toggleTheme}
          onNavigate={navigateTo}
        />

        <main>
          <HeroSection onExplore={() => navigateTo('projects')} />
          <BentoAbout onCopyEmail={() => copyText(EMAIL_ADDRESS, 'Email')} />
          <ProjectsShowcase onOpenDrawer={setDrawerProject} />
          <ServicesSection />
          <ProcessFaqSection />
          <ContactSection onNotify={notify} onCopyText={copyText} />
        </main>

        <footer className="relative z-10 mt-6 border-t border-[var(--border)] pb-24 pt-8 md:pb-8">
          <div className="mx-auto flex max-w-[1160px] flex-wrap items-center justify-between gap-4 px-4 sm:px-6">
            <div className="flex flex-wrap items-center gap-3 text-sm text-[var(--text-muted)]">
              <span className="font-display font-bold text-[var(--text)]">Ashish Sharma</span>
              <span>&copy; 2026 · Built in Kolkata, India</span>
            </div>
            <div className="flex items-center gap-5 text-sm text-[var(--text-muted)]">
              <a
                href={GITHUB_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="transition-colors hover:text-[var(--accent)]"
              >
                GitHub
              </a>
              <a
                href={TELEGRAM_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="transition-colors hover:text-[var(--accent)]"
              >
                Telegram
              </a>
              <button
                type="button"
                onClick={() => navigateTo('hero')}
                className="transition-colors hover:text-[var(--accent)]"
              >
                Back to top ↑
              </button>
            </div>
          </div>
        </footer>

        <ArchitectureDrawer project={drawerProject} onClose={() => setDrawerProject(null)} />

        <AnimatePresence>
          {toast && (
            <motion.div
              key={toast.id}
              role="status"
              aria-live="polite"
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 10 }}
              className={`toast-notification fixed bottom-20 right-4 z-[120] max-w-xs rounded-xl px-4 py-3 text-sm font-semibold shadow-2xl md:bottom-6 md:right-6 ${
                toast.isError
                  ? 'bg-red-800 text-white'
                  : 'bg-[var(--btn-primary-bg)] text-[var(--btn-primary-text)]'
              }`}
            >
              {toast.message}
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </MotionConfig>
  );
}
