import { useRef } from 'react';
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion';
import { Briefcase, Code2, Home, Mail, Moon, Send, Sun, User } from 'lucide-react';
import { GITHUB_URL, TELEGRAM_URL } from '../data/portfolio';

const NAV_ITEMS = [
  { id: 'hero', label: 'Home', Icon: Home },
  { id: 'about', label: 'About', Icon: User },
  { id: 'projects', label: 'Projects', Icon: Code2 },
  { id: 'services', label: 'Services', Icon: Briefcase },
  { id: 'contact', label: 'Contact', Icon: Mail },
];

function DockIcon({ item, mouseX, activeSection, onNavigate }) {
  const ref = useRef(null);
  const distance = useTransform(mouseX, (val) => {
    const bounds = ref.current?.getBoundingClientRect() ?? { x: 0, width: 0 };
    return val - bounds.x - bounds.width / 2;
  });
  const scaleSync = useTransform(distance, [-120, 0, 120], [1, 1.28, 1]);
  const scale = useSpring(scaleSync, { stiffness: 380, damping: 24, mass: 0.35 });
  const isActive = activeSection === item.id;
  const Icon = item.Icon;

  return (
    <motion.a
      ref={ref}
      href={`#${item.id}`}
      onClick={(e) => {
        e.preventDefault();
        onNavigate(item.id);
      }}
      style={{ scale }}
      className={`relative flex items-center gap-1.5 rounded-full px-3.5 py-2 text-xs font-medium transition-colors ${
        isActive
          ? 'text-[#09090b]'
          : 'text-[var(--text-muted)] hover:text-[var(--text)]'
      }`}
    >
      {isActive && (
        <motion.span
          layoutId="dock-active-pill"
          transition={{ type: 'spring', stiffness: 420, damping: 32 }}
          className="absolute inset-0 rounded-full bg-[var(--accent)]"
        />
      )}
      <Icon className="relative z-10 h-3.5 w-3.5" aria-hidden="true" />
      <span className="relative z-10">{item.label}</span>
    </motion.a>
  );
}

export default function FloatingDockNav({ activeSection, isLight, onToggleTheme, onNavigate }) {
  const mouseX = useMotionValue(Infinity);

  return (
    <>
      {/* Top Floating Brand + Desktop Dock */}
      <header className="fixed inset-x-0 top-3 z-50 px-4">
        <div className="mx-auto flex max-w-[1160px] items-center justify-between gap-3">
          {/* Brand Pill */}
          <a
            href="#hero"
            onClick={(e) => {
              e.preventDefault();
              onNavigate('hero');
            }}
            className="inline-flex items-center gap-2.5 rounded-full border border-[var(--border)] bg-[var(--glass-bg)] px-4 py-2.5 font-display text-base font-bold tracking-tight shadow-lg backdrop-blur-xl transition-colors hover:border-[var(--border-hover)]"
          >
            <span
              className="h-2 w-2 rounded-full bg-[var(--accent)]"
              style={{ boxShadow: '0 0 12px var(--accent)' }}
              aria-hidden="true"
            />
            <span>Ashish</span>
          </a>

          {/* Center Desktop Aceternity Floating Dock */}
          <nav
            aria-label="Primary navigation"
            onMouseMove={(e) => mouseX.set(e.pageX)}
            onMouseLeave={() => mouseX.set(Infinity)}
            className="hidden items-center gap-1 rounded-full border border-[var(--border)] bg-[var(--glass-bg)] p-1.5 shadow-xl backdrop-blur-xl md:flex"
          >
            {NAV_ITEMS.map((item) => (
              <DockIcon
                key={item.id}
                item={item}
                mouseX={mouseX}
                activeSection={activeSection}
                onNavigate={onNavigate}
              />
            ))}
          </nav>

          {/* Right Quick Actions + Theme Toggle */}
          <div className="flex items-center gap-2 rounded-full border border-[var(--border)] bg-[var(--glass-bg)] p-1.5 shadow-lg backdrop-blur-xl">
            <a
              href={TELEGRAM_URL}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Message on Telegram"
              className="hidden h-9 w-9 items-center justify-center rounded-full text-[var(--text-muted)] transition-colors hover:bg-[var(--accent-soft)] hover:text-[var(--accent)] sm:inline-flex"
            >
              <Send className="h-4 w-4" aria-hidden="true" />
            </a>
            <a
              href={GITHUB_URL}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub profile"
              className="hidden h-9 w-9 items-center justify-center rounded-full text-[var(--text-muted)] transition-colors hover:bg-[var(--accent-soft)] hover:text-[var(--accent)] sm:inline-flex"
            >
              <svg viewBox="0 0 24 24" className="h-4 w-4 fill-current" aria-hidden="true">
                <path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0 1 12 6.844a9.59 9.59 0 0 1 2.504.337c1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.02 10.02 0 0 0 22 12.017C22 6.484 17.522 2 12 2z" />
              </svg>
            </a>
            <button
              type="button"
              id="theme-toggle"
              onClick={onToggleTheme}
              aria-label="Toggle color theme"
              className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-[var(--border)] bg-[var(--bg-elevated)] text-[var(--text)] transition-transform duration-200 hover:rotate-12 hover:border-[var(--accent)]"
            >
              {isLight ? (
                <Moon className="h-4 w-4" aria-hidden="true" />
              ) : (
                <Sun className="h-4 w-4" aria-hidden="true" />
              )}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Bottom Floating Dock */}
      <nav
        aria-label="Mobile dock navigation"
        className="fixed inset-x-0 bottom-4 z-50 flex justify-center px-4 md:hidden"
      >
        <div className="flex items-center gap-1 rounded-full border border-[var(--border)] bg-[var(--glass-bg)] p-1.5 shadow-2xl backdrop-blur-xl">
          {NAV_ITEMS.map((item) => {
            const Icon = item.Icon;
            const isActive = activeSection === item.id;
            return (
              <a
                key={item.id}
                href={`#${item.id}`}
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate(item.id);
                }}
                aria-label={item.label}
                className={`relative flex items-center gap-1 rounded-full px-3 py-2 text-xs font-semibold transition-colors ${
                  isActive ? 'text-[#09090b]' : 'text-[var(--text-muted)]'
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="mobile-dock-pill"
                    transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                    className="absolute inset-0 rounded-full bg-[var(--accent)]"
                  />
                )}
                <Icon className="relative z-10 h-4 w-4" aria-hidden="true" />
                {isActive && <span className="relative z-10">{item.label}</span>}
              </a>
            );
          })}
        </div>
      </nav>
    </>
  );
}
