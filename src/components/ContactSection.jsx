import { useRef, useState } from 'react';
import emailjs from '@emailjs/browser';
import { Copy, Mail, Send } from 'lucide-react';
import {
  EMAILJS_CONFIG,
  EMAIL_ADDRESS,
  GITHUB_URL,
  TELEGRAM_HANDLE,
  TELEGRAM_URL,
} from '../data/portfolio';
import { BlurFade, SpotlightCard } from './ui/MotionPrimitives';

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export default function ContactSection({ onNotify, onCopyText }) {
  const formRef = useRef(null);
  const nameRef = useRef(null);
  const emailRef = useRef(null);
  const messageRef = useRef(null);
  const [sending, setSending] = useState(false);

  async function handleSubmit(e) {
    e.preventDefault();
    const form = formRef.current;
    if (!form) return;

    const nameVal = nameRef.current?.value.trim() || '';
    const emailVal = emailRef.current?.value.trim() || '';
    const msgVal = messageRef.current?.value.trim() || '';

    if (nameVal.length < 2) {
      onNotify('Please enter your name (at least 2 characters).', true);
      nameRef.current?.focus();
      return;
    }
    if (!EMAIL_REGEX.test(emailVal)) {
      onNotify('Please enter a valid email address.', true);
      emailRef.current?.focus();
      return;
    }
    if (msgVal.length < 5) {
      onNotify('Please enter a short message (at least 5 characters).', true);
      messageRef.current?.focus();
      return;
    }

    setSending(true);
    try {
      await emailjs.sendForm(
        EMAILJS_CONFIG.serviceId,
        EMAILJS_CONFIG.templateId,
        form,
        EMAILJS_CONFIG.publicKey
      );
      onNotify('Message sent successfully! ✓');
      form.reset();
    } catch (err) {
      console.error('EmailJS Error:', err);
      onNotify('Failed to send. Please try Telegram or Email directly.', true);
    } finally {
      setSending(false);
    }
  }

  function handleQuickCopy(e, text, label) {
    e.preventDefault();
    e.stopPropagation();
    onCopyText(text, label);
  }

  return (
    <section id="contact" className="relative z-10 py-20 md:py-24">
      <div className="mx-auto max-w-[1160px] px-4 sm:px-6">
        <BlurFade className="mb-10">
          <span className="mb-2 inline-block font-mono text-xs uppercase tracking-widest text-[var(--accent)]">
            05 / Contact
          </span>
          <h2 className="max-w-2xl font-display text-3xl font-bold leading-tight tracking-tight sm:text-4xl">
            Let&apos;s build something together.
          </h2>
        </BlurFade>

        <div className="grid grid-cols-1 items-start gap-7 lg:grid-cols-[0.95fr_1.25fr]">
          {/* Left Channels */}
          <BlurFade delay={0.05}>
            <div>
              <p className="mb-5 text-sm leading-relaxed text-[var(--text-muted)] sm:text-base">
                Have an Android/Flutter app idea, product landing page, or freelance inquiry? Reach out directly on
                Telegram, email, or use the message form.
              </p>

              <div className="mb-6 inline-flex items-center gap-2.5 rounded-full border border-[var(--border)] bg-[var(--bg-card)] px-4 py-2 text-xs font-medium">
                <span className="h-2 w-2 animate-pulse rounded-full bg-emerald-500" aria-hidden="true" />
                <span>Available for freelance &amp; remote work</span>
              </div>

              <div className="flex flex-col gap-3">
                <a href={`mailto:${EMAIL_ADDRESS}`} className="block transition-transform hover:translate-x-1">
                  <SpotlightCard className="p-4">
                    <div className="flex items-center justify-between gap-3">
                      <div className="flex min-w-0 items-center gap-4">
                        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[var(--border)] bg-[var(--bg-elevated)] text-[var(--text)] transition-colors group-hover:border-[var(--accent)] group-hover:bg-[var(--accent)] group-hover:text-[#09090b]">
                          <Mail className="h-4 w-4" aria-hidden="true" />
                        </div>
                        <div className="min-w-0">
                          <span className="block font-mono text-[10px] uppercase tracking-wider text-[var(--text-muted)]">
                            Email
                          </span>
                          <span className="block truncate text-sm font-semibold">{EMAIL_ADDRESS}</span>
                        </div>
                      </div>
                      <button
                        type="button"
                        onClick={(e) => handleQuickCopy(e, EMAIL_ADDRESS, 'Email')}
                        aria-label="Copy email address"
                        className="inline-flex shrink-0 items-center gap-1 rounded-full border border-[var(--border)] bg-[var(--bg-elevated)] px-2.5 py-1 font-mono text-[11px] text-[var(--text-muted)] transition-colors hover:border-[var(--accent)] hover:text-[var(--accent)]"
                      >
                        <Copy className="h-3 w-3" aria-hidden="true" />
                        <span>Copy</span>
                      </button>
                    </div>
                  </SpotlightCard>
                </a>

                <a
                  href={TELEGRAM_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block transition-transform hover:translate-x-1"
                >
                  <SpotlightCard className="p-4">
                    <div className="flex items-center justify-between gap-3">
                      <div className="flex min-w-0 items-center gap-4">
                        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[var(--border)] bg-[var(--bg-elevated)] text-[var(--text)] transition-colors group-hover:border-[var(--accent)] group-hover:bg-[var(--accent)] group-hover:text-[#09090b]">
                          <Send className="h-4 w-4" aria-hidden="true" />
                        </div>
                        <div className="min-w-0">
                          <span className="block font-mono text-[10px] uppercase tracking-wider text-[var(--text-muted)]">
                            Telegram
                          </span>
                          <span className="block truncate text-sm font-semibold">{TELEGRAM_HANDLE}</span>
                        </div>
                      </div>
                      <button
                        type="button"
                        onClick={(e) => handleQuickCopy(e, TELEGRAM_HANDLE, 'Telegram username')}
                        aria-label="Copy Telegram username"
                        className="inline-flex shrink-0 items-center gap-1 rounded-full border border-[var(--border)] bg-[var(--bg-elevated)] px-2.5 py-1 font-mono text-[11px] text-[var(--text-muted)] transition-colors hover:border-[var(--accent)] hover:text-[var(--accent)]"
                      >
                        <Copy className="h-3 w-3" aria-hidden="true" />
                        <span>Copy</span>
                      </button>
                    </div>
                  </SpotlightCard>
                </a>

                <a
                  href={GITHUB_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block transition-transform hover:translate-x-1"
                >
                  <SpotlightCard className="p-4">
                    <div className="flex items-center gap-4">
                      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[var(--border)] bg-[var(--bg-elevated)] text-[var(--text)] transition-colors group-hover:border-[var(--accent)] group-hover:bg-[var(--accent)] group-hover:text-[#09090b]">
                        <svg viewBox="0 0 24 24" className="h-4 w-4 fill-current" aria-hidden="true">
                          <path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0 1 12 6.844a9.59 9.59 0 0 1 2.504.337c1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.02 10.02 0 0 0 22 12.017C22 6.484 17.522 2 12 2z" />
                        </svg>
                      </div>
                      <div className="min-w-0">
                        <span className="block font-mono text-[10px] uppercase tracking-wider text-[var(--text-muted)]">
                          GitHub
                        </span>
                        <span className="block truncate text-sm font-semibold">github.com/itx-ashu-5k</span>
                      </div>
                    </div>
                  </SpotlightCard>
                </a>
              </div>
            </div>
          </BlurFade>

          {/* Right Form Panel */}
          <BlurFade delay={0.1}>
            <SpotlightCard className="p-6 sm:p-8">
              <form ref={formRef} id="contact-form" onSubmit={handleSubmit} noValidate className="space-y-4">
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="user_name"
                      className="mb-1.5 block font-mono text-[11px] uppercase tracking-wider text-[var(--text-muted)]"
                    >
                      Your Name
                    </label>
                    <input
                      ref={nameRef}
                      id="user_name"
                      name="user_name"
                      type="text"
                      placeholder="e.g. Rohan Roy"
                      autoComplete="name"
                      required
                      className="w-full rounded-xl border border-[var(--border)] bg-[var(--bg-elevated)] px-4 py-3 text-sm outline-none transition-colors focus:border-[var(--accent)]"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="user_email"
                      className="mb-1.5 block font-mono text-[11px] uppercase tracking-wider text-[var(--text-muted)]"
                    >
                      Your Email
                    </label>
                    <input
                      ref={emailRef}
                      id="user_email"
                      name="user_email"
                      type="email"
                      placeholder="you@example.com"
                      autoComplete="email"
                      required
                      className="w-full rounded-xl border border-[var(--border)] bg-[var(--bg-elevated)] px-4 py-3 text-sm outline-none transition-colors focus:border-[var(--accent)]"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="subject"
                    className="mb-1.5 block font-mono text-[11px] uppercase tracking-wider text-[var(--text-muted)]"
                  >
                    Subject
                  </label>
                  <input
                    id="subject"
                    name="subject"
                    type="text"
                    placeholder="Flutter app, website, or collaboration"
                    className="w-full rounded-xl border border-[var(--border)] bg-[var(--bg-elevated)] px-4 py-3 text-sm outline-none transition-colors focus:border-[var(--accent)]"
                  />
                </div>

                <div>
                  <label
                    htmlFor="message"
                    className="mb-1.5 block font-mono text-[11px] uppercase tracking-wider text-[var(--text-muted)]"
                  >
                    Your Message
                  </label>
                  <textarea
                    ref={messageRef}
                    id="message"
                    name="message"
                    rows={5}
                    placeholder="Tell me about your project timeline or requirements..."
                    required
                    className="w-full resize-y rounded-xl border border-[var(--border)] bg-[var(--bg-elevated)] px-4 py-3 text-sm outline-none transition-colors focus:border-[var(--accent)]"
                  />
                </div>

                <button
                  type="submit"
                  disabled={sending}
                  className="group inline-flex w-full items-center justify-center gap-2 rounded-full bg-[var(--btn-primary-bg)] px-6 py-3.5 text-sm font-semibold text-[var(--btn-primary-text)] transition-all hover:shadow-[0_12px_28px_var(--accent-glow)] disabled:opacity-60"
                >
                  <span className="submit-text">{sending ? 'Sending...' : 'Send Message'}</span>
                  <span className="submit-arrow transition-transform group-hover:translate-x-1" aria-hidden="true">
                    →
                  </span>
                </button>
              </form>
            </SpotlightCard>
          </BlurFade>
        </div>
      </div>
    </section>
  );
}
