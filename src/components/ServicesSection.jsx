import { Code2, Smartphone, Zap } from 'lucide-react';
import { SERVICES } from '../data/portfolio';
import { BlurFade, SpotlightCard } from './ui/MotionPrimitives';

const ICON_MAP = {
  smartphone: Smartphone,
  zap: Zap,
  code: Code2,
};

export default function ServicesSection() {
  return (
    <section id="services" className="relative z-10 py-20 md:py-24">
      <div className="mx-auto max-w-[1160px] px-4 sm:px-6">
        <BlurFade className="mb-10">
          <span className="mb-2 inline-block font-mono text-xs uppercase tracking-widest text-[var(--accent)]">
            03 / Services
          </span>
          <h2 className="max-w-2xl font-display text-3xl font-bold leading-tight tracking-tight sm:text-4xl">
            How I can help your next product.
          </h2>
        </BlurFade>

        <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
          {SERVICES.map((service, idx) => {
            const Icon = ICON_MAP[service.icon] || Code2;
            return (
              <BlurFade key={service.id} delay={idx * 0.06}>
                <SpotlightCard className="h-full p-6 sm:p-7">
                  <div className="mb-5 inline-flex h-11 w-11 items-center justify-center rounded-xl border border-amber-500/25 bg-[var(--accent-soft)] text-[var(--accent)]">
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <h3 className="mb-2 font-display text-xl font-bold">{service.title}</h3>
                  <p className="text-sm leading-relaxed text-[var(--text-muted)]">{service.description}</p>
                </SpotlightCard>
              </BlurFade>
            );
          })}
        </div>
      </div>
    </section>
  );
}
