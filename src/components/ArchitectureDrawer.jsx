import { useEffect, useRef } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { X } from 'lucide-react';

export default function ArchitectureDrawer({ project, onClose }) {
  const closeBtnRef = useRef(null);
  const lastFocusedRef = useRef(null);

  useEffect(() => {
    if (!project) return undefined;
    lastFocusedRef.current = document.activeElement;
    document.body.style.overflow = 'hidden';
    const timer = setTimeout(() => closeBtnRef.current?.focus(), 60);

    function handleKeyDown(e) {
      if (e.key === 'Escape') {
        onClose();
      }
    }
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      clearTimeout(timer);
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKeyDown);
      if (lastFocusedRef.current && typeof lastFocusedRef.current.focus === 'function') {
        lastFocusedRef.current.focus();
      }
    };
  }, [project, onClose]);

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-labelledby="drawer-title"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          onClick={(e) => {
            if (e.target === e.currentTarget) onClose();
          }}
          className="fixed inset-0 z-[100] flex justify-end bg-black/70 backdrop-blur-sm"
        >
          <motion.div
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', stiffness: 360, damping: 34 }}
            className="flex h-full w-full max-w-[480px] flex-col gap-5 overflow-y-auto border-l border-[var(--border)] bg-[var(--bg-elevated)] p-6 sm:p-8"
          >
            <div className="flex items-center justify-between">
              <span className="font-mono text-xs uppercase tracking-wider text-[var(--accent)]">
                {project.drawer.eyebrow}
              </span>
              <button
                ref={closeBtnRef}
                type="button"
                onClick={onClose}
                aria-label="Close drawer"
                className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[var(--border)] bg-[var(--bg-card)] transition-colors hover:border-[var(--accent)] hover:bg-[var(--accent-soft)]"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>

            <h2 id="drawer-title" className="font-display text-2xl font-bold tracking-tight">
              {project.title}
            </h2>
            <p className="text-sm leading-relaxed text-[var(--text-muted)]">{project.drawer.summary}</p>

            <div>
              <h3 className="mb-3 font-mono text-xs uppercase tracking-wider text-[var(--text-muted)]">
                Key Engineering Highlights
              </h3>
              <ul className="space-y-2.5">
                {project.drawer.points.map((pt) => (
                  <li key={pt} className="relative pl-4 text-sm leading-relaxed">
                    <span
                      aria-hidden="true"
                      className="absolute left-0 top-2 h-1.5 w-1.5 rounded-full bg-[var(--accent)]"
                    />
                    {pt}
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h3 className="mb-3 font-mono text-xs uppercase tracking-wider text-[var(--text-muted)]">
                Stack Used
              </h3>
              <div className="flex flex-wrap gap-1.5">
                {project.stack.map((tech) => (
                  <span
                    key={tech}
                    className="rounded-lg border border-[var(--border)] bg-[var(--bg-card)] px-2.5 py-1 font-mono text-xs text-[var(--text-muted)]"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>

            <div className="mt-auto flex flex-wrap gap-3 pt-4">
              {project.drawer.links.map((lnk) => (
                <a
                  key={lnk.label}
                  href={lnk.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={
                    lnk.primary
                      ? 'rounded-full bg-[var(--btn-primary-bg)] px-5 py-2.5 text-xs font-semibold text-[var(--btn-primary-text)]'
                      : 'rounded-full border border-[var(--border)] bg-[var(--bg-card)] px-5 py-2.5 text-xs font-semibold hover:border-[var(--accent)]'
                  }
                >
                  {lnk.label}
                </a>
              ))}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
