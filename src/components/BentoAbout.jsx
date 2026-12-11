import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Copy } from 'lucide-react';
import { EMAIL_ADDRESS, MARQUEE_STACK, STACK_CATEGORIES } from '../data/portfolio';
import { BlurFade, SpotlightCard } from './ui/MotionPrimitives';

export default function BentoAbout({ onCopyEmail }) {
  const [istTime, setIstTime] = useState('--:--');
  const [activeStack, setActiveStack] = useState('mobile');

  useEffect(() => {
    function updateClock() {
      try {
        setIstTime(
          new Intl.DateTimeFormat('en-IN', {
            timeZone: 'Asia/Kolkata',
            hour: '2-digit',
            minute: '2-digit',
            hour12: true,
          }).format(new Date())
        );
      } catch {
        setIstTime('Kolkata, IN');
      }
    }
    updateClock();
    const timer = setInterval(updateClock, 30000);
    return () => clearInterval(timer);
  }, []);

  const currentStack = STACK_CATEGORIES[activeStack];

  return (
    <section id="about" className="relative z-10 py-20 md:py-24">
      <div className="mx-auto max-w-[1160px] px-4 sm:px-6">
        <BlurFade className="mb-10">
          <span className="mb-2 inline-block font-mono text-xs uppercase tracking-widest text-[var(--accent)]">
            01 / About &amp; Craft
          </span>
          <h2 className="max-w-2xl font-display text-3xl font-bold leading-tight tracking-tight sm:text-4xl">
            Engineering mobile software that feels effortless.
          </h2>
        </BlurFade>

        <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
          {/* Card 1: Engineering Bio (2 cols) */}
          <BlurFade delay={0.05} className="md:col-span-2">
            <SpotlightCard className="flex h-full flex-col justify-between p-6 sm:p-7">
              <div>
                <div className="mb-3 font-mono text-xs uppercase tracking-wider text-[var(--accent)]">
                  Developer Focus
                </div>
                <h3 className="mb-3 font-display text-xl font-bold sm:text-2xl">
                  Clean architecture, zero bloat, real-world speed.
                </h3>
                <p className="mb-6 text-sm leading-relaxed text-[var(--text-muted)] sm:text-[0.95rem]">
                  I build cross-platform mobile apps and web tools focused on smooth 60fps frame pacing, offline
                  reliability, and maintainable code. From writing custom pure-Dart engines and Kotlin platform bridges
                  to configuring Firebase cloud sync, I care about every interaction users touch.
                </p>
              </div>
              <div className="flex flex-wrap gap-2">
                {['Material 3 UI', 'Native Android Bridges', 'Offline Persistence', 'SEO-First Web'].map((item) => (
                  <span
                    key={item}
                    className="rounded-full border border-[var(--border)] bg-[var(--bg-elevated)] px-3 py-1 font-mono text-xs"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </SpotlightCard>
          </BlurFade>

          {/* Card 2: Live Kolkata IST Clock (1 col) */}
          <BlurFade delay={0.1}>
            <SpotlightCard className="flex h-full flex-col justify-between p-6 sm:p-7">
              <div className="font-mono text-xs uppercase tracking-wider text-[var(--accent)]">
                Location &amp; Time
              </div>
              <div className="my-5">
                <span className="block font-display text-3xl font-bold tracking-tight sm:text-4xl">{istTime}</span>
                <span className="font-mono text-xs text-[var(--accent)]">IST (UTC+5:30)</span>
              </div>
              <div>
                <strong className="block text-base">Kolkata, West Bengal</strong>
                <span className="text-sm text-[var(--text-muted)]">Remote &amp; freelance worldwide</span>
              </div>
            </SpotlightCard>
          </BlurFade>

          {/* Card 3: Framer Motion layoutId Tech Stack Switcher (1 col) */}
          <BlurFade delay={0.14}>
            <SpotlightCard className="flex h-full flex-col justify-between p-6 sm:p-7">
              <div>
                <div className="mb-4 flex items-center justify-between gap-2">
                  <span className="font-mono text-xs uppercase tracking-wider text-[var(--accent)]">Tech Stack</span>
                  <div
                    role="tablist"
                    aria-label="Technology categories"
                    className="inline-flex rounded-full border border-[var(--border)] bg-[var(--bg-elevated)] p-0.5"
                  >
                    {Object.entries(STACK_CATEGORIES).map(([key, cat]) => {
                      const active = activeStack === key;
                      return (
                        <button
                          key={key}
                          type="button"
                          role="tab"
                          aria-selected={active}
                          onClick={() => setActiveStack(key)}
                          className={`relative rounded-full px-2.5 py-1 text-[11px] font-semibold transition-colors ${
                            active ? 'text-[#09090b]' : 'text-[var(--text-muted)]'
                          }`}
                        >
                          {active && (
                            <motion.span
                              layoutId="stack-tab-bg"
                              transition={{ type: 'spring', stiffness: 450, damping: 32 }}
                              className="absolute inset-0 rounded-full bg-[var(--accent)]"
                            />
                          )}
                          <span className="relative z-10">{cat.label}</span>
                        </button>
                      );
                    })}
                  </div>
                </div>

                <AnimatePresence mode="wait">
                  <motion.div
                    key={activeStack}
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -8 }}
                    transition={{ duration: 0.2 }}
                  >
                    <div className="mb-4 flex flex-wrap gap-1.5">
                      {currentStack.pills.map((pill) => (
                        <span
                          key={pill}
                          className="rounded-lg border border-[var(--border)] bg-[var(--bg-elevated)] px-2.5 py-1 font-mono text-xs"
                        >
                          {pill}
                        </span>
                      ))}
                    </div>
                    <p className="text-xs leading-relaxed text-[var(--text-muted)]">{currentStack.note}</p>
                  </motion.div>
                </AnimatePresence>
              </div>
            </SpotlightCard>
          </BlurFade>

          {/* Card 4: Dart Snippet + Magic UI Infinite Marquee (2 cols) */}
          <BlurFade delay={0.18} className="md:col-span-2">
            <SpotlightCard className="flex h-full flex-col justify-between">
              <div>
                <div className="flex items-center justify-between gap-3 border-b border-[var(--border)] px-5 py-3">
                  <div className="flex items-center gap-1.5" aria-hidden="true">
                    <span className="h-2.5 w-2.5 rounded-full bg-red-500" />
                    <span className="h-2.5 w-2.5 rounded-full bg-amber-500" />
                    <span className="h-2.5 w-2.5 rounded-full bg-emerald-500" />
                  </div>
                  <span className="mr-auto font-mono text-xs text-[var(--text-muted)]">ashish_workflow.dart</span>
                  <button
                    type="button"
                    onClick={onCopyEmail}
                    className="inline-flex items-center gap-1.5 rounded-full border border-[var(--border)] bg-[var(--bg-elevated)] px-3 py-1 font-mono text-[11px] transition-colors hover:border-[var(--accent)] hover:bg-[var(--accent-soft)]"
                  >
                    <Copy className="h-3 w-3" aria-hidden="true" />
                    <span>Copy Email</span>
                  </button>
                </div>

                <pre className="overflow-x-auto px-5 py-4 font-mono text-xs leading-relaxed sm:text-[0.84rem]">
                  <code>
                    <span className="text-[var(--accent)]">final</span> developer ={' '}
                    <span className="text-sky-400">AppBuilder</span>({'\n'}
                    {'  '}name: <span className="text-emerald-400">&apos;Ashish Sharma&apos;</span>,{'\n'}
                    {'  '}email: <span className="text-emerald-400">&apos;{EMAIL_ADDRESS}&apos;</span>,{'\n'}
                    {'  '}priority: <span className="text-emerald-400">&apos;Performance &amp; Clean UX&apos;</span>,{'\n'}
                    );
                  </code>
                </pre>
              </div>

              {/* Magic UI Infinite Marquee Strip */}
              <div
                aria-label="Core technologies marquee"
                className="marquee-group relative overflow-hidden border-t border-[var(--border)] py-3"
                style={{
                  maskImage: 'linear-gradient(to right, transparent, #000 10%, #000 90%, transparent)',
                  WebkitMaskImage: 'linear-gradient(to right, transparent, #000 10%, #000 90%, transparent)',
                }}
              >
                <div className="marquee-track gap-3">
                  {[...MARQUEE_STACK, ...MARQUEE_STACK].map((tech, idx) => (
                    <span
                      key={`${tech}-${idx}`}
                      className="rounded-full border border-[var(--border)] bg-[var(--bg-elevated)] px-3 py-1 font-mono text-[11px] text-[var(--text-muted)]"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </SpotlightCard>
          </BlurFade>
        </div>
      </div>
    </section>
  );
}
