import React, { useEffect, useState } from 'react';
import { motion } from 'motion/react';
import { Button, Card, Chip, SectionHeader } from '../../components/primitives';
import { ArrowUpRightIcon, SealStampIcon } from '../../icons/ArkvoidIcons';
import { useReducedMotion } from '../../lib/lenis';
import { ARKVOID_BRAND } from '../../styles/tokens';
import { AuroraShaderCanvas } from '../hero/AuroraShaderCanvas';

export interface WaitlistSectionProps {
  sectionIndex?: string;
}

const WAITLIST_ROLES = [
  'Player',
  'Builder',
  'Researcher',
  'Investor',
  'Co-founder',
] as const;

type WaitlistRole = (typeof WAITLIST_ROLES)[number];

const EMAIL_RE = /^[^\s@<>()[\]\\,;:\s@"]+@(?:[A-Za-z0-9-]+\.)+[A-Za-z]{2,63}$/;

interface FallbackState {
  reason: string;
  mailtoHref: string;
}

export const WaitlistSection: React.FC<WaitlistSectionProps> = ({ sectionIndex = '17' }) => {
  const reducedMotion = useReducedMotion();
  const [email, setEmail] = useState('');
  const [role, setRole] = useState<WaitlistRole>('Player');
  const [note, setNote] = useState('');
  const [website, setWebsite] = useState(''); // honeypot
  const [validationError, setValidationError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const [cooldownSec, setCooldownSec] = useState(0);
  const [deliveredSuccess, setDeliveredSuccess] = useState(false);
  const [fallback, setFallback] = useState<FallbackState | null>(null);

  useEffect(() => {
    if (cooldownSec <= 0) return;
    const timer = window.setInterval(() => {
      setCooldownSec((prev) => (prev <= 1 ? 0 : prev - 1));
    }, 1000);
    return () => window.clearInterval(timer);
  }, [cooldownSec]);

  const buildMailtoHref = (targetEmail: string, targetRole: WaitlistRole, targetNote: string) => {
    const subject = `Arkvoid Waitlist — ${targetRole}`;
    const body = [
      `Hi Manish,`,
      ``,
      `I would like to join the Arkvoid waitlist.`,
      `I am a: ${targetRole}`,
      `Email: ${targetEmail || '(not entered)'}`,
      targetNote.trim() ? `Note: ${targetNote.trim()}` : '',
    ]
      .filter(Boolean)
      .join('\n');

    return `mailto:${ARKVOID_BRAND.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (submitting || cooldownSec > 0) return;

    const trimmedEmail = email.trim();
    if (!trimmedEmail || !EMAIL_RE.test(trimmedEmail)) {
      setValidationError('Enter a valid email address so we know where to write.');
      return;
    }

    setValidationError(null);
    setFallback(null);
    setSubmitting(true);

    try {
      const response = await fetch('/api/waitlist', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          email: trimmedEmail,
          role,
          note: note.trim().slice(0, 500),
          website,
        }),
      });

      const contentType = response.headers.get('content-type') || '';
      const isJson = contentType.includes('application/json');
      const data = isJson ? ((await response.json()) as { ok?: boolean; message?: string; delivered?: boolean; filtered?: boolean }) : null;

      if (response.ok && data?.ok && data.delivered) {
        setDeliveredSuccess(true);
        setCooldownSec(10);
        return;
      }

      // Honest fallback when 503 env missing or non-JSON/404 local preview
      const reason =
        response.status === 503
          ? data?.message || 'The waitlist mail relay is not configured on this server yet.'
          : response.status === 404 || !isJson
            ? 'The /api/waitlist serverless function is not mounted in this preview environment.'
            : data?.message || 'Could not forward your waitlist entry automatically right now.';

      setFallback({
        reason,
        mailtoHref: buildMailtoHref(trimmedEmail, role, note),
      });
      setCooldownSec(4);
    } catch {
      setFallback({
        reason: 'Could not reach the waitlist endpoint right now.',
        mailtoHref: buildMailtoHref(trimmedEmail, role, note),
      });
      setCooldownSec(4);
    } finally {
      setSubmitting(false);
    }
  };

  const handleReset = () => {
    setDeliveredSuccess(false);
    setFallback(null);
    setValidationError(null);
    setNote('');
  };

  return (
    <section id="waitlist" aria-label="Waitlist" className="ark-container py-14 md:py-24">
      <div className="relative rounded-[32px] md:rounded-[44px] border border-[var(--mist)] bg-[var(--porcelain)] overflow-hidden p-6 sm:p-10 lg:p-14 shadow-[0_24px_60px_-34px_rgba(10,13,24,0.16)]">
        {/* Reuse Aurora WebGL Shader Backdrop */}
        <AuroraShaderCanvas />

        {/* Soft contrast veil keeping light typography crisp */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#F4F5F8]/55 via-[#F4F5F8]/35 to-[#F4F5F8]/65"
        />

        <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          <div className="lg:col-span-5">
            <SectionHeader
              index={sectionIndex}
              category="Waitlist"
              lead="Be early to the"
              italicWord="first"
              continuation="world."
              description="Early access rolls out in small cohorts as browser and phone tests open. No spam, and you can unsubscribe at any time."
            />
          </div>

          <div className="lg:col-span-7">
            <Card
              radius="panel"
              className="p-6 sm:p-9 border border-white/70 bg-[var(--paper)]/94 shadow-[0_20px_50px_-24px_rgba(10,13,24,0.18)]"
            >
              {deliveredSuccess ? (
                <div className="py-4 space-y-6">
                  <div className="flex items-center gap-4">
                    <motion.div
                      initial={
                        reducedMotion
                          ? { opacity: 1, scale: 1 }
                          : { opacity: 0, scale: 1.45, rotate: -10 }
                      }
                      animate={{ opacity: 1, scale: 1, rotate: 0 }}
                      transition={{ duration: 0.42, ease: [0.22, 1, 0.36, 1] }}
                      className="inline-flex items-center justify-center w-14 h-14 rounded-[18px] bg-[var(--cinnabar)] text-white shadow-[0_10px_24px_-8px_rgba(229,72,47,0.55)] shrink-0"
                    >
                      <SealStampIcon size={26} />
                    </motion.div>

                    <div>
                      <span className="type-mono-label text-[10.5px] text-[var(--cinnabar)]">
                        SEALED &amp; FORWARDED · {role.toUpperCase()}
                      </span>
                      <h3 className="mt-1 type-h3 text-[var(--ink)]">You&apos;re on the list.</h3>
                    </div>
                  </div>

                  <p className="text-[15.5px] leading-[1.6] text-[var(--slate)]">
                    Your waitlist request for <strong className="text-[var(--ink)]">{email}</strong>{' '}
                    was delivered to Arkvoid Inc. We use it only for waitlist invites and honest
                    progress updates.
                  </p>

                  <div className="pt-2">
                    <Button variant="secondary" onClick={handleReset}>
                      Submit another entry
                    </Button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="space-y-6">
                  {/* Honeypot field hidden from screen readers and keyboard tabbing */}
                  <div className="sr-only" aria-hidden="true">
                    <label htmlFor="waitlist-website">Leave this blank</label>
                    <input
                      id="waitlist-website"
                      name="website"
                      type="text"
                      tabIndex={-1}
                      autoComplete="off"
                      value={website}
                      onChange={(e) => setWebsite(e.target.value)}
                    />
                  </div>

                  {/* Email */}
                  <div>
                    <label
                      htmlFor="waitlist-email-input"
                      className="block type-mono-label text-[11px] text-[var(--slate)] mb-2"
                    >
                      EMAIL ADDRESS
                    </label>
                    <input
                      id="waitlist-email-input"
                      type="email"
                      required
                      value={email}
                      onChange={(e) => {
                        setEmail(e.target.value);
                        if (validationError) setValidationError(null);
                      }}
                      placeholder="you@domain.com"
                      className="w-full min-h-[52px] px-5 rounded-full bg-[var(--porcelain)] border border-[var(--mist)] text-[16px] text-[var(--ink)] placeholder:text-[var(--slate-soft)] focus:outline-none focus:border-[var(--ultramarine)]"
                    />
                  </div>

                  {/* Pill selector: I am a: */}
                  <div>
                    <span className="block type-mono-label text-[11px] text-[var(--slate)] mb-2.5">
                      I AM A:
                    </span>
                    <div className="flex flex-wrap gap-2" role="group" aria-label="I am a">
                      {WAITLIST_ROLES.map((option) => (
                        <Chip
                          key={option}
                          active={role === option}
                          onClick={() => setRole(option)}
                        >
                          {option}
                        </Chip>
                      ))}
                    </div>
                  </div>

                  {/* Optional note */}
                  <div>
                    <label
                      htmlFor="waitlist-note-input"
                      className="block type-mono-label text-[11px] text-[var(--slate)] mb-2"
                    >
                      OPTIONAL NOTE
                    </label>
                    <textarea
                      id="waitlist-note-input"
                      rows={3}
                      maxLength={500}
                      value={note}
                      onChange={(e) => setNote(e.target.value)}
                      placeholder="What draws you to Arkvoid, or what are you building?"
                      className="w-full p-4 rounded-[22px] bg-[var(--porcelain)] border border-[var(--mist)] text-[15px] text-[var(--ink)] placeholder:text-[var(--slate-soft)] focus:outline-none focus:border-[var(--ultramarine)] resize-y"
                    />
                  </div>

                  {validationError ? (
                    <p
                      role="alert"
                      className="rounded-[16px] bg-[var(--cinnabar)]/8 border border-[var(--cinnabar)]/25 px-4 py-3 text-[14px] text-[var(--cinnabar)]"
                    >
                      {validationError}
                    </p>
                  ) : null}

                  {fallback ? (
                    <div
                      role="status"
                      className="rounded-[20px] bg-[var(--porcelain)] border border-[var(--cinnabar)]/30 p-4 sm:p-5 space-y-3"
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span className="type-mono-label text-[10.5px] text-[var(--cinnabar)]">
                          EMAIL RELAY UNAVAILABLE — NO EMAIL WAS SENT
                        </span>
                      </div>
                      <p className="text-[14px] leading-[1.55] text-[var(--slate)]">
                        {fallback.reason} Send your note directly so nothing is lost:
                      </p>
                      <div className="pt-1">
                        <a
                          href={fallback.mailtoHref}
                          className="inline-flex items-center justify-center gap-3 rounded-full min-h-[46px] px-5 py-2.5 bg-[var(--ink)] text-[var(--paper)] text-[15px] font-medium hover:bg-[var(--ultramarine)] transition-colors focus-visible:outline-2 focus-visible:outline-[var(--ultramarine)]"
                        >
                          <span>Email {ARKVOID_BRAND.email} directly</span>
                          <span
                            aria-hidden="true"
                            className="inline-flex items-center justify-center w-7 h-7 rounded-full bg-[var(--paper)]/16 text-[var(--paper)]"
                          >
                            <ArrowUpRightIcon size={15} />
                          </span>
                        </a>
                      </div>
                    </div>
                  ) : null}

                  <div className="pt-1 flex flex-wrap items-center justify-between gap-4">
                    <Button
                      type="submit"
                      variant="primary"
                      size="lg"
                      disabled={submitting || cooldownSec > 0}
                    >
                      {submitting
                        ? 'Sending...'
                        : cooldownSec > 0
                          ? `Wait ${cooldownSec}s`
                          : 'Join the waitlist'}
                    </Button>

                    <span className="text-[13px] text-[var(--slate)]">
                      Only waitlist and progress updates.
                    </span>
                  </div>
                </form>
              )}
            </Card>
          </div>
        </div>
      </div>
    </section>
  );
};
