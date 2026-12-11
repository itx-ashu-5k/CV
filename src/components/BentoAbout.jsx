import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, Copy, GitBranch, PackageCheck } from 'lucide-react';
import { EMAIL_ADDRESS, GITHUB_URL, MARQUEE_STACK, STACK_CATEGORIES } from '../data/portfolio';
import { BlurFade, SpotlightCard } from './ui/MotionPrimitives';

const STATS_CACHE_KEY = 'gh_stats_cache_v1';

export default function BentoAbout({ onCopyEmail }) {
  const [istTime, setIstTime] = useState('--:--');
  const [activeStack, setActiveStack] = useState('mobile');
  const [ghStats, setGhStats] = useState({
    publicRepos: 3,
    ytRelease: 'v1.9.9',
    loaded: false,
  });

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

  useEffect(() => {
    try {
      const cached = sessionStorage.getItem(STATS_CACHE_KEY);
      if (cached) {
        setGhStats({ ...JSON.parse(cached), loaded: true });
        return undefined;
      }
    } catch {
      // ignore storage access issues
    }

    const controller = new AbortController();
    Promise.allSettled([
      fetch('https://api.github.com/users/itx-ashu-5k', { signal: controller.signal }).then((r) =>
        r.ok ? r.json() : null
      ),
      fetch('https://api.github.com/repos/itx-ashu-5k/yt-flow/releases/latest', {
        signal: controller.signal,
      }).then((r) => (r.ok ? r.json() : null)),
    ])
      .then(([userRes, relRes]) => {
        const nextStats = {
          publicRepos:
            userRes.status === 'fulfilled' && userRes.value?.public_repos
              ? userRes.value.public_repos
              : 3,
          ytRelease:
            relRes.status === 'fulfilled' && relRes.value?.tag_name
              ? relRes.value.tag_name
              : 'v1.9.9',
        };
        setGhStats({ ...nextStats, loaded: true });
        try {
          sessionStorage.setItem(STATS_CACHE_KEY, JSON.stringify(nextStats));
        } catch {
          // ignore
        }
      })
      .catch(() => {});

    return () => controller.abort();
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
          <BlurFade delay={0.04} className="md:col-span-2">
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
          <BlurFade delay={0.08}>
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
          <BlurFade delay={0.1}>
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
                    initial={{ opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -6 }}
                    transition={{ duration: 0.18 }}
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
          <BlurFade delay={0.14} className="md:col-span-2">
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

          {/* Card 5: Live GitHub & YT Flow Stats Bento Strip (3 cols) */}
          <BlurFade delay={0.18} className="md:col-span-3">
            <SpotlightCard className="p-5 sm:p-6">
              <div className="grid grid-cols-1 items-center gap-4 sm:grid-cols-2 lg:grid-cols-4">
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-amber-500/25 bg-[var(--accent-soft)] text-[var(--accent)]">
                    <GitBranch className="h-4 w-4" aria-hidden="true" />
                  </div>
                  <div>
                    <span className="block font-mono text-[11px] uppercase tracking-wider text-[var(--text-muted)]">
                      Public GitHub Repos
                    </span>
                    <strong className="font-display text-lg">{ghStats.publicRepos} Repositories</strong>
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-amber-500/25 bg-[var(--accent-soft)] text-[var(--accent)]">
                    <PackageCheck className="h-4 w-4" aria-hidden="true" />
                  </div>
                  <div>
                    <span className="block font-mono text-[11px] uppercase tracking-wider text-[var(--text-muted)]">
                      YT Flow Latest Build
                    </span>
                    <strong className="font-display text-lg">{ghStats.ytRelease} Live</strong>
                  </div>
                </div>

                <div>
                  <span className="block font-mono text-[11px] uppercase tracking-wider text-[var(--text-muted)]">
                    Core Focus
                  </span>
                  <strong className="font-display text-base">Flutter · Kotlin · Firebase</strong>
                </div>

                <div className="flex sm:justify-end">
                  <a
                    href={GITHUB_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-full border border-[var(--border)] bg-[var(--bg-elevated)] px-4 py-2 font-mono text-xs font-semibold transition-colors hover:border-[var(--accent)] hover:bg-[var(--accent-soft)]"
                  >
                    <span>@itx-ashu-5k</span>
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                </div>
              </div>
            </SpotlightCard>
          </BlurFade>
        </div>
      </div>
    </section>
  );
}
