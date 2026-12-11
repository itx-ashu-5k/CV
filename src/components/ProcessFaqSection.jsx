import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ChevronDown } from 'lucide-react';
import { FAQS, PROCESS_STEPS } from '../data/portfolio';
import { BlurFade, SpotlightCard } from './ui/MotionPrimitives';

export default function ProcessFaqSection() {
  const [activeStepId, setActiveStepId] = useState(PROCESS_STEPS[0].id);
  const [openFaq, setOpenFaq] = useState(0);

  const currentStep = PROCESS_STEPS.find((s) => s.id === activeStepId) || PROCESS_STEPS[0];

  return (
    <section id="process" className="relative z-10 py-20 md:py-24">
      <div className="mx-auto max-w-[1160px] px-4 sm:px-6">
        <BlurFade className="mb-10">
          <span className="mb-2 inline-block font-mono text-xs uppercase tracking-widest text-[var(--accent)]">
            04 / Process &amp; FAQ
          </span>
          <h2 className="max-w-2xl font-display text-3xl font-bold leading-tight tracking-tight sm:text-4xl">
            From idea to signed APK &amp; live product.
          </h2>
        </BlurFade>

        <div className="grid grid-cols-1 gap-5 lg:grid-cols-[1.05fr_0.95fr]">
          {/* Left: Interactive 4-Step Workflow */}
          <BlurFade delay={0.04}>
            <SpotlightCard className="flex h-full flex-col justify-between p-6 sm:p-7">
              <div>
                <div className="mb-4 flex flex-wrap gap-1.5" role="tablist" aria-label="Development process steps">
                  {PROCESS_STEPS.map((item) => {
                    const active = item.id === activeStepId;
                    return (
                      <button
                        key={item.id}
                        type="button"
                        role="tab"
                        aria-selected={active}
                        onClick={() => setActiveStepId(item.id)}
                        className={`relative rounded-full px-3 py-1.5 font-mono text-xs font-semibold transition-colors ${
                          active ? 'text-[#09090b]' : 'text-[var(--text-muted)] hover:text-[var(--text)]'
                        }`}
                      >
                        {active && (
                          <motion.span
                            layoutId="process-step-bg"
                            transition={{ type: 'spring', stiffness: 440, damping: 32 }}
                            className="absolute inset-0 rounded-full bg-[var(--accent)]"
                          />
                        )}
                        <span className="relative z-10">
                          {item.step} · {item.title.split(' ')[0]}
                        </span>
                      </button>
                    );
                  })}
                </div>

                <AnimatePresence mode="wait">
                  <motion.div
                    key={currentStep.id}
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -8 }}
                    transition={{ duration: 0.2 }}
                  >
                    <div className="mb-3 flex items-center justify-between gap-2">
                      <span className="font-mono text-xs uppercase tracking-wider text-[var(--accent)]">
                        Step {currentStep.step}
                      </span>
                      <span className="rounded-full border border-[var(--border)] bg-[var(--bg-elevated)] px-2.5 py-0.5 font-mono text-[11px] text-[var(--text-muted)]">
                        {currentStep.duration}
                      </span>
                    </div>

                    <h3 className="mb-2.5 font-display text-2xl font-bold">{currentStep.title}</h3>
                    <p className="mb-5 text-sm leading-relaxed text-[var(--text-muted)]">{currentStep.summary}</p>

                    <div className="space-y-2 border-t border-[var(--border)] pt-4">
                      <span className="block font-mono text-[11px] uppercase tracking-wider text-[var(--text-muted)]">
                        Deliverables
                      </span>
                      <div className="flex flex-wrap gap-2">
                        {currentStep.deliverables.map((d) => (
                          <span
                            key={d}
                            className="rounded-lg border border-[var(--border)] bg-[var(--bg-elevated)] px-3 py-1.5 font-mono text-xs"
                          >
                            {d}
                          </span>
                        ))}
                      </div>
                    </div>
                  </motion.div>
                </AnimatePresence>
              </div>
            </SpotlightCard>
          </BlurFade>

          {/* Right: Smooth Expandable Client FAQ Accordion */}
          <BlurFade delay={0.08}>
            <div className="space-y-3">
              {FAQS.map((item, idx) => {
                const isOpen = openFaq === idx;
                return (
                  <SpotlightCard key={item.q} className="p-0">
                    <button
                      type="button"
                      aria-expanded={isOpen}
                      onClick={() => setOpenFaq(isOpen ? -1 : idx)}
                      className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left"
                    >
                      <span className="font-display text-sm font-semibold sm:text-base">{item.q}</span>
                      <motion.span
                        animate={{ rotate: isOpen ? 180 : 0 }}
                        transition={{ duration: 0.2 }}
                        className="shrink-0 text-[var(--accent)]"
                      >
                        <ChevronDown className="h-4 w-4" aria-hidden="true" />
                      </motion.span>
                    </button>

                    <AnimatePresence initial={false}>
                      {isOpen && (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: 'auto', opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
                          className="overflow-hidden"
                        >
                          <p className="border-t border-[var(--border)] px-5 pb-4 pt-3 text-sm leading-relaxed text-[var(--text-muted)]">
                            {item.a}
                          </p>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </SpotlightCard>
                );
              })}
            </div>
          </BlurFade>
        </div>
      </div>
    </section>
  );
}
