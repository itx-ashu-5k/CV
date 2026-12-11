import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { CALC_MODES, PROJECTS } from '../data/portfolio';
import { BlurFade, BorderBeam, SpotlightCard } from './ui/MotionPrimitives';

function YtFlowPhonePreview() {
  const [phoneTab, setPhoneTab] = useState('dl');

  return (
    <div className="flex justify-center">
      <div className="w-full max-w-[276px] rounded-[32px] border border-white/15 bg-[#141418] p-3 shadow-2xl">
        <div className="mx-auto mb-2.5 h-3.5 w-16 rounded-full bg-[#09090b]" aria-hidden="true" />
        <div className="min-h-[250px] rounded-[22px] border border-white/10 bg-[#0c0c10] p-4 text-zinc-50">
          <div className="mb-3.5 flex items-center justify-between">
            <span className="font-display text-base font-bold">YT Flow</span>
            <span className="font-mono text-[11px] text-amber-400">v1.9.9</span>
          </div>

          <div
            role="tablist"
            aria-label="YT Flow preview tabs"
            className="mb-3.5 grid grid-cols-2 gap-1 rounded-xl bg-[#18181f] p-1"
          >
            {[
              { id: 'dl', label: 'Downloader' },
              { id: 'audio', label: 'Player' },
            ].map((t) => {
              const active = phoneTab === t.id;
              return (
                <button
                  key={t.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setPhoneTab(t.id)}
                  className={`relative rounded-lg py-1.5 text-xs font-semibold transition-colors ${
                    active ? 'text-[#09090b]' : 'text-zinc-400'
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="yt-phone-pill"
                      transition={{ type: 'spring', stiffness: 440, damping: 32 }}
                      className="absolute inset-0 rounded-lg bg-amber-400"
                    />
                  )}
                  <span className="relative z-10">{t.label}</span>
                </button>
              );
            })}
          </div>

          <AnimatePresence mode="wait">
            {phoneTab === 'dl' ? (
              <motion.div
                key="dl"
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.2 }}
              >
                <div className="mb-3.5 rounded-xl border border-amber-400/25 bg-amber-400/10 p-3">
                  <span className="mb-0.5 block font-mono text-[10px] uppercase text-amber-400">
                    Stream Extractor
                  </span>
                  <strong className="block text-sm">1080p / 4K Muxed Video</strong>
                  <span className="text-[11px] text-zinc-400">MediaMuxer + Multi-Audio</span>
                </div>
                <div className="space-y-2">
                  <div className="flex justify-between font-mono text-[11px] text-zinc-300">
                    <span>MP4 · H.264</span>
                    <span>Ready</span>
                  </div>
                  <div className="h-1.5 overflow-hidden rounded-full bg-zinc-800">
                    <div className="h-full w-[86%] rounded-full bg-gradient-to-r from-amber-500 to-orange-400" />
                  </div>
                  <div className="flex justify-between font-mono text-[11px] text-zinc-300">
                    <span>MP3 · 320 kbps</span>
                    <span>ID3</span>
                  </div>
                  <div className="h-1.5 overflow-hidden rounded-full bg-zinc-800">
                    <div className="h-full w-full rounded-full bg-gradient-to-r from-amber-500 to-orange-400" />
                  </div>
                </div>
              </motion.div>
            ) : (
              <motion.div
                key="audio"
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.2 }}
              >
                <div className="mb-4 rounded-xl border border-amber-400/25 bg-amber-400/10 p-3">
                  <span className="mb-0.5 block font-mono text-[10px] uppercase text-amber-400">
                    MediaStyle Service
                  </span>
                  <strong className="block text-sm">Background Audio Player</strong>
                  <span className="text-[11px] text-zinc-400">Sleep Timer · Auto-Pause</span>
                </div>
                <div className="flex h-11 items-end justify-center gap-1.5" aria-hidden="true">
                  {[18, 34, 24, 38, 20].map((h, i) => (
                    <span
                      key={i}
                      className="eq-bar w-1.5 rounded-full bg-amber-400"
                      style={{ height: `${h}px`, animationDelay: `${i * 0.14}s` }}
                    />
                  ))}
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}

function MiniCalcWidget() {
  const [mode, setMode] = useState('sci');
  const current = CALC_MODES[mode];

  return (
    <div className="mb-5 rounded-2xl border border-[var(--border)] bg-[var(--bg-elevated)] p-3.5">
      <div className="mb-3 flex flex-wrap gap-1.5" role="tablist" aria-label="Pro Calculator modes">
        {Object.entries(CALC_MODES).map(([key, item]) => {
          const active = mode === key;
          return (
            <button
              key={key}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => setMode(key)}
              className={`relative rounded-full px-2.5 py-1 font-mono text-[11px] font-semibold transition-colors ${
                active ? 'text-[#09090b]' : 'text-[var(--text-muted)]'
              }`}
            >
              {active && (
                <motion.span
                  layoutId="calc-mode-pill"
                  transition={{ type: 'spring', stiffness: 450, damping: 32 }}
                  className="absolute inset-0 rounded-full bg-[var(--accent)]"
                />
              )}
              <span className="relative z-10">{item.label}</span>
            </button>
          );
        })}
      </div>

      <AnimatePresence mode="wait">
        <motion.div
          key={mode}
          initial={{ opacity: 0, y: 6 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -6 }}
          transition={{ duration: 0.18 }}
          className="flex flex-wrap items-baseline justify-between gap-2 font-mono"
        >
          <span className="text-xs text-[var(--text-muted)]">{current.expr}</span>
          <strong className="text-sm text-[var(--accent)]">{current.ans}</strong>
        </motion.div>
      </AnimatePresence>
    </div>
  );
}

export default function ProjectsShowcase({ onOpenDrawer }) {
  const [filter, setFilter] = useState('all');

  const visibleProjects = PROJECTS.filter((p) => filter === 'all' || p.category === filter);
  const featured = visibleProjects.find((p) => p.featured);
  const secondary = visibleProjects.filter((p) => !p.featured);

  return (
    <section id="projects" className="relative z-10 py-20 md:py-24">
      <div className="mx-auto max-w-[1160px] px-4 sm:px-6">
        <div className="mb-10 flex flex-wrap items-end justify-between gap-5">
          <BlurFade>
            <span className="mb-2 inline-block font-mono text-xs uppercase tracking-widest text-[var(--accent)]">
              02 / Selected Work
            </span>
            <h2 className="font-display text-3xl font-bold leading-tight tracking-tight sm:text-4xl">
              Real apps built and shipped.
            </h2>
          </BlurFade>

          {/* LayoutId Filter Bar */}
          <div
            role="group"
            aria-label="Filter projects"
            className="inline-flex rounded-full border border-[var(--border)] bg-[var(--bg-card)] p-1"
          >
            {[
              { id: 'all', label: 'All' },
              { id: 'flutter', label: 'Flutter' },
              { id: 'web', label: 'Web' },
            ].map((item) => {
              const active = filter === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setFilter(item.id)}
                  className={`relative rounded-full px-4 py-1.5 text-xs font-semibold transition-colors ${
                    active ? 'text-[var(--btn-primary-text)]' : 'text-[var(--text-muted)]'
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="project-filter-pill"
                      transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                      className="absolute inset-0 rounded-full bg-[var(--btn-primary-bg)]"
                    />
                  )}
                  <span className="relative z-10">{item.label}</span>
                </button>
              );
            })}
          </div>
        </div>

        <motion.div layout className="space-y-5">
          {/* Flagship Featured Card with Magic UI BorderBeam */}
          <AnimatePresence mode="popLayout">
            {featured && (
              <motion.div
                key={featured.id}
                layout
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.97 }}
                transition={{ duration: 0.35 }}
              >
                <SpotlightCard className="relative p-6 sm:p-8 lg:p-9">
                  <BorderBeam />
                  <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-[1.15fr_0.85fr]">
                    <div>
                      <div className="mb-4 flex flex-wrap gap-2">
                        <span className="rounded-full border border-amber-500/30 bg-[var(--accent-soft)] px-3 py-1 font-mono text-[11px] text-[var(--accent)]">
                          {featured.badgePrimary}
                        </span>
                        <span className="rounded-full border border-[var(--border)] bg-[var(--bg-elevated)] px-3 py-1 font-mono text-[11px] text-[var(--text-muted)]">
                          {featured.badgeSecondary}
                        </span>
                      </div>

                      <h3 className="mb-3 font-display text-2xl font-bold tracking-tight sm:text-3xl">
                        {featured.title}
                      </h3>
                      <p className="mb-5 text-sm leading-relaxed text-[var(--text-muted)] sm:text-[0.95rem]">
                        {featured.description}
                      </p>

                      <div className="mb-6 flex flex-wrap gap-1.5">
                        {featured.stack.map((tech) => (
                          <span
                            key={tech}
                            className="rounded-lg border border-[var(--border)] bg-[var(--bg-elevated)] px-2.5 py-1 font-mono text-xs text-[var(--text-muted)]"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>

                      <div className="flex flex-wrap items-center gap-3">
                        <button
                          type="button"
                          onClick={() => onOpenDrawer(featured)}
                          className="rounded-full bg-[var(--btn-primary-bg)] px-5 py-2.5 text-xs font-semibold text-[var(--btn-primary-text)] transition-transform hover:-translate-y-0.5"
                        >
                          Architecture Details
                        </button>
                        <a
                          href={featured.liveUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="rounded-full border border-[var(--border)] bg-[var(--bg-elevated)] px-5 py-2.5 text-xs font-semibold transition-colors hover:border-[var(--accent)] hover:bg-[var(--accent-soft)]"
                        >
                          {featured.liveLabel}
                        </a>
                        <a
                          href={featured.githubUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="px-2 py-1 text-xs font-semibold text-[var(--text-muted)] transition-colors hover:text-[var(--accent)]"
                        >
                          GitHub →
                        </a>
                      </div>
                    </div>

                    <YtFlowPhonePreview />
                  </div>
                </SpotlightCard>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Secondary Cards Subgrid */}
          {secondary.length > 0 && (
            <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
              <AnimatePresence mode="popLayout">
                {secondary.map((project) => (
                  <motion.div
                    key={project.id}
                    layout
                    initial={{ opacity: 0, y: 18 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.97 }}
                    transition={{ duration: 0.3 }}
                  >
                    <SpotlightCard className="flex h-full flex-col justify-between p-6 sm:p-7">
                      <div>
                        <div className="mb-4 flex flex-wrap gap-2">
                          <span className="rounded-full border border-amber-500/30 bg-[var(--accent-soft)] px-3 py-1 font-mono text-[11px] text-[var(--accent)]">
                            {project.badgePrimary}
                          </span>
                          <span className="rounded-full border border-[var(--border)] bg-[var(--bg-elevated)] px-3 py-1 font-mono text-[11px] text-[var(--text-muted)]">
                            {project.badgeSecondary}
                          </span>
                        </div>

                        <h3 className="mb-2.5 font-display text-2xl font-bold tracking-tight">{project.title}</h3>
                        <p className="mb-5 text-sm leading-relaxed text-[var(--text-muted)]">{project.description}</p>

                        {project.hasMiniCalc && <MiniCalcWidget />}

                        {project.seoMetrics && (
                          <div className="mb-5 grid grid-cols-3 gap-2">
                            {project.seoMetrics.map((m) => (
                              <div
                                key={m.label}
                                className="rounded-xl border border-[var(--border)] bg-[var(--bg-elevated)] p-2.5"
                              >
                                <strong className="block font-display text-sm text-[var(--accent)]">{m.value}</strong>
                                <span className="text-[11px] text-[var(--text-muted)]">{m.label}</span>
                              </div>
                            ))}
                          </div>
                        )}
                      </div>

                      <div>
                        <div className="mb-5 flex flex-wrap gap-1.5">
                          {project.stack.map((tech) => (
                            <span
                              key={tech}
                              className="rounded-lg border border-[var(--border)] bg-[var(--bg-elevated)] px-2.5 py-1 font-mono text-xs text-[var(--text-muted)]"
                            >
                              {tech}
                            </span>
                          ))}
                        </div>

                        <div className="flex flex-wrap items-center gap-3">
                          <button
                            type="button"
                            onClick={() => onOpenDrawer(project)}
                            className="rounded-full bg-[var(--btn-primary-bg)] px-5 py-2.5 text-xs font-semibold text-[var(--btn-primary-text)] transition-transform hover:-translate-y-0.5"
                          >
                            Architecture Details
                          </button>
                          {project.githubUrl && (
                            <a
                              href={project.githubUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="px-2 py-1 text-xs font-semibold text-[var(--text-muted)] transition-colors hover:text-[var(--accent)]"
                            >
                              GitHub →
                            </a>
                          )}
                        </div>
                      </div>
                    </SpotlightCard>
                  </motion.div>
                ))}
              </AnimatePresence>
            </div>
          )}
        </motion.div>
      </div>
    </section>
  );
}
