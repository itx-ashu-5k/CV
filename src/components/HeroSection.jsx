import { useRef } from 'react';
import { motion, useMotionValue, useReducedMotion, useSpring } from 'framer-motion';
import { ArrowRight, Send } from 'lucide-react';
import { TELEGRAM_URL } from '../data/portfolio';
import { BlurFade, Magnetic } from './ui/MotionPrimitives';

export default function HeroSection({ onExplore }) {
  const prefersReduced = useReducedMotion();
  const stageRef = useRef(null);

  const rotX = useMotionValue(0);
  const rotY = useMotionValue(0);
  const springRotX = useSpring(rotX, { stiffness: 200, damping: 24 });
  const springRotY = useSpring(rotY, { stiffness: 200, damping: 24 });

  function handleMouseMove(e) {
    if (prefersReduced || !stageRef.current) return;
    if (!window.matchMedia('(hover: hover) and (pointer: fine)').matches) return;
    const rect = stageRef.current.getBoundingClientRect();
    const dx = (e.clientX - (rect.left + rect.width / 2)) / (rect.width / 2);
    const dy = (e.clientY - (rect.top + rect.height / 2)) / (rect.height / 2);
    rotX.set(-dy * 8);
    rotY.set(dx * 8);
  }

  function handleMouseLeave() {
    rotX.set(0);
    rotY.set(0);
  }

  return (
    <section id="hero" className="relative z-10 flex min-h-[100dvh] items-center pb-16 pt-28 md:pt-32">
      <div className="mx-auto grid w-full max-w-[1160px] grid-cols-1 items-center gap-12 px-4 sm:px-6 lg:grid-cols-[1.2fr_0.9fr]">
        {/* Left Copy */}
        <div className="order-2 text-center lg:order-1 lg:text-left">
          <BlurFade delay={0}>
            <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-amber-500/30 bg-[var(--accent-soft)] px-3.5 py-1.5 font-mono text-xs text-[var(--accent)]">
              <span className="h-2 w-2 animate-pulse rounded-full bg-emerald-500" aria-hidden="true" />
              <span>Available for Flutter &amp; Web Projects</span>
            </div>
          </BlurFade>

          <BlurFade delay={0.06}>
            <p className="mb-2 font-mono text-sm tracking-wide text-[var(--text-muted)]">
              Hi, I&apos;m Ashish Sharma
            </p>
          </BlurFade>

          <BlurFade delay={0.12}>
            <h1 className="hero-title mb-5 font-display text-4xl font-bold leading-[1.06] tracking-tight sm:text-5xl lg:text-6xl">
              I&apos;m an{' '}
              <span className="hero-role bg-gradient-to-r from-[var(--text)] via-[var(--text)] to-[var(--accent)] bg-clip-text text-transparent">
                App Developer
              </span>
            </h1>
          </BlurFade>

          <BlurFade delay={0.18}>
            <p className="mx-auto mb-8 max-w-xl text-base leading-relaxed text-[var(--text-muted)] lg:mx-0 lg:text-[1.05rem]">
              Crafting fast, offline-capable Flutter Android apps and responsive web experiences from Kolkata, India —
              engineered with clean Dart architecture, Firebase backends, and spring-driven UI motion.
            </p>
          </BlurFade>

          <BlurFade delay={0.24}>
            <div className="mb-8 flex flex-wrap items-center justify-center gap-3 lg:justify-start">
              <Magnetic>
                <a
                  href="#projects"
                  onClick={(e) => {
                    e.preventDefault();
                    onExplore();
                  }}
                  className="inline-flex items-center gap-2 rounded-full bg-[var(--btn-primary-bg)] px-6 py-3.5 text-sm font-semibold text-[var(--btn-primary-text)] shadow-lg transition-shadow hover:shadow-[0_14px_30px_var(--accent-glow)]"
                >
                  <span>Explore Projects</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </a>
              </Magnetic>

              <Magnetic>
                <a
                  href={TELEGRAM_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full border border-[var(--border)] bg-[var(--bg-card)] px-6 py-3.5 text-sm font-semibold text-[var(--text)] transition-colors hover:border-[var(--accent)] hover:bg-[var(--accent-soft)]"
                >
                  <Send className="h-4 w-4" aria-hidden="true" />
                  <span>Telegram</span>
                </a>
              </Magnetic>
            </div>
          </BlurFade>

          <BlurFade delay={0.3}>
            <div className="flex flex-wrap justify-center gap-6 border-t border-[var(--border)] pt-5 lg:justify-start">
              <div>
                <span className="block font-mono text-[11px] uppercase tracking-wider text-[var(--text-muted)]">
                  Primary Stack
                </span>
                <span className="text-sm font-semibold">Flutter · Dart · Firebase</span>
              </div>
              <div>
                <span className="block font-mono text-[11px] uppercase tracking-wider text-[var(--text-muted)]">
                  Based In
                </span>
                <span className="text-sm font-semibold">Kolkata, India</span>
              </div>
            </div>
          </BlurFade>
        </div>

        {/* Right Portrait Stage */}
        <div className="order-1 flex justify-center lg:order-2">
          <BlurFade delay={0.1}>
            <motion.div
              ref={stageRef}
              onMouseMove={handleMouseMove}
              onMouseLeave={handleMouseLeave}
              style={{
                rotateX: springRotX,
                rotateY: springRotY,
                transformPerspective: 900,
              }}
              className="relative inline-flex items-center justify-center"
            >
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -inset-6 rounded-full blur-2xl"
                style={{
                  background: 'radial-gradient(circle, var(--accent-glow) 0%, transparent 70%)',
                }}
              />

              <div
                className="img-wrapper relative z-10 h-[235px] w-[235px] overflow-hidden rounded-full shadow-2xl sm:h-[300px] sm:w-[300px] lg:h-[355px] lg:w-[355px]"
                style={{ border: '2px solid var(--profile-border)' }}
              >
                <img
                  src="/assets/profile.webp"
                  alt="Ashish Sharma - App Developer in Kolkata"
                  className="profile-img h-full w-full object-cover transition-transform duration-500 hover:scale-105"
                  width="400"
                  height="400"
                  fetchPriority="high"
                  decoding="async"
                />
              </div>

              {/* Floating Spring Badges */}
              <motion.div
                aria-hidden="true"
                animate={prefersReduced ? undefined : { y: [-6, 6, -6] }}
                transition={{ duration: 4.5, repeat: Infinity, ease: 'easeInOut' }}
                className="absolute -right-2 top-[11%] z-20 hidden items-center gap-2 rounded-full border border-[var(--border)] bg-[var(--glass-bg)] px-3.5 py-1.5 font-mono text-xs font-medium shadow-xl backdrop-blur-md sm:inline-flex"
              >
                <span className="h-2 w-2 rounded-full bg-[var(--accent)]" />
                <span>Flutter &amp; Kotlin</span>
              </motion.div>

              <motion.div
                aria-hidden="true"
                animate={prefersReduced ? undefined : { y: [6, -6, 6] }}
                transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
                className="absolute -left-2 bottom-[9%] z-20 hidden items-center rounded-full border border-[var(--border)] bg-[var(--glass-bg)] px-3.5 py-1.5 font-mono text-xs font-medium shadow-xl backdrop-blur-md sm:inline-flex"
              >
                <span>v1.9+ Shipped</span>
              </motion.div>
            </motion.div>
          </BlurFade>
        </div>
      </div>
    </section>
  );
}
