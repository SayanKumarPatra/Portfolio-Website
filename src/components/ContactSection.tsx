import { Check, Copy, Mail, MapPin, Phone, Send } from 'lucide-react';
import { motion, useReducedMotion } from 'motion/react';
import { type FormEvent, useState } from 'react';
import { PORTFOLIO_DATA } from '../config/portfolio';
import { useLanguage } from '../context/LanguageContext';
import { SocialIconsRow } from './SocialIconsRow';

export function ContactSection() {
  const { t } = useLanguage();
  const prefersReducedMotion = useReducedMotion();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');
  const [honeypot, setHoneypot] = useState('');
  const [status, setStatus] = useState<{
    kind: 'error' | 'ready';
    mailtoHref?: string;
    formattedMessage?: string;
  } | null>(null);
  const [copied, setCopied] = useState(false);

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    if (honeypot.trim().length > 0) {
      return;
    }

    const trimmedName = name.trim();
    const trimmedEmail = email.trim();
    const trimmedSubject = subject.trim();
    const trimmedMessage = message.trim();
    const emailValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail);

    if (!trimmedName || !emailValid || !trimmedSubject || !trimmedMessage) {
      setStatus({ kind: 'error' });
      return;
    }

    const formatted = `Name: ${trimmedName}\nEmail: ${trimmedEmail}\nSubject: ${trimmedSubject}\n\n${trimmedMessage}`;
    const mailtoHref = `mailto:${PORTFOLIO_DATA.owner.email}?subject=${encodeURIComponent(
      trimmedSubject
    )}&body=${encodeURIComponent(formatted)}`;

    setStatus({
      kind: 'ready',
      mailtoHref,
      formattedMessage: formatted,
    });
    setCopied(false);
  };

  const handleCopyMessage = async () => {
    if (!status?.formattedMessage) return;
    try {
      await navigator.clipboard.writeText(status.formattedMessage);
      setCopied(true);
    } catch {
      setCopied(false);
    }
  };

  const inputClass =
    'w-full min-h-[44px] px-3 py-2 rounded-lg bg-white/[0.03] border border-white/12 text-sm text-[var(--text-main)] placeholder:text-white/35 focus:outline-none focus:border-[#A855F7]/75 transition-colors';

  return (
    <section id="contact" className="py-3 sm:py-4 px-4 sm:px-6 lg:px-8">
      <div className="max-w-5xl mx-auto flex flex-col gap-3">
        {/* Centered Contact Me heading preserved */}
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 8 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 'some' }}
          transition={{ duration: prefersReducedMotion ? 0 : 0.28, ease: [0.22, 1, 0.36, 1] }}
          className="flex flex-col items-center text-center gap-1"
        >
          <div className="flex items-center justify-center gap-2.5 sm:gap-3">
            <span
              aria-hidden="true"
              className="w-7 sm:w-12 h-[1.5px] rounded-full bg-gradient-to-r from-transparent to-[#A855F7]/80"
            />
            <h2 className="font-display font-bold text-[20px] sm:text-2xl text-[var(--text-main)] leading-tight">
              {t.contact.titlePrefix}{' '}
              <span className="text-purple-accent">{t.contact.titleAccent}</span>
            </h2>
            <span
              aria-hidden="true"
              className="w-7 sm:w-12 h-[1.5px] rounded-full bg-gradient-to-l from-transparent to-[#60A5FA]/70"
            />
          </div>
          {t.contact.subtitle && (
            <p className="text-xs sm:text-[13px] text-[var(--text-muted)] max-w-xl leading-snug">
              {t.contact.subtitle}
            </p>
          )}
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 lg:gap-6 items-start border-t border-white/10 pt-3">
          {/* Left Column: Borderless hairline contact details + official social icons */}
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 8 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 'some' }}
            transition={{ duration: prefersReducedMotion ? 0 : 0.28, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-5 flex flex-col divide-y divide-white/10"
          >
            <a
              href={PORTFOLIO_DATA.owner.mobileHref}
              className="min-h-[44px] py-2.5 flex items-center gap-3 hover:bg-white/[0.02] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#A855F7]/70"
            >
              <Phone className="w-4 h-4 text-[#C084FC] shrink-0" aria-hidden="true" />
              <div className="min-w-0">
                <p className="text-[11px] font-medium text-[var(--text-muted)]">
                  {t.contact.mobileLabel}
                </p>
                <p className="text-sm font-semibold text-[var(--text-main)] tabular-nums font-mono">
                  {PORTFOLIO_DATA.owner.mobile}
                </p>
              </div>
            </a>

            <a
              href={PORTFOLIO_DATA.owner.emailHref}
              className="min-h-[44px] py-2.5 flex items-center gap-3 hover:bg-white/[0.02] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#A855F7]/70"
            >
              <Mail className="w-4 h-4 text-[#C084FC] shrink-0" aria-hidden="true" />
              <div className="min-w-0">
                <p className="text-[11px] font-medium text-[var(--text-muted)]">
                  {t.contact.emailLabel}
                </p>
                <p className="text-xs sm:text-sm font-semibold text-[var(--text-main)] break-all font-mono">
                  {PORTFOLIO_DATA.owner.email}
                </p>
              </div>
            </a>

            <div className="py-2.5 flex items-start gap-3">
              <MapPin className="w-4 h-4 text-[#C084FC] shrink-0 mt-0.5" aria-hidden="true" />
              <div className="min-w-0">
                <p className="text-[11px] font-medium text-[var(--text-muted)]">
                  {t.contact.addressLabel}
                </p>
                <p className="text-xs sm:text-[13px] text-[var(--text-main)] leading-snug mt-0.5">
                  {t.contact.addressFormatted}
                </p>
              </div>
            </div>

            <div className="pt-3 pb-1 flex flex-col items-center lg:items-start gap-2.5">
              <h3 className="font-display font-semibold text-sm sm:text-[15px] text-[var(--text-main)]">
                {t.contact.connectHeading}
              </h3>
              <SocialIconsRow size="md" colored />
            </div>
          </motion.div>

          {/* Right Column: Clean borderless form separated by hairline divider */}
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 8 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 'some' }}
            transition={{
              duration: prefersReducedMotion ? 0 : 0.28,
              delay: prefersReducedMotion ? 0 : 0.04,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="lg:col-span-7 border-t lg:border-t-0 lg:border-l border-white/10 pt-3 lg:pt-0 lg:pl-6"
          >
            <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-2.5">
              <input
                type="text"
                name="company_website"
                tabIndex={-1}
                autoComplete="off"
                value={honeypot}
                onChange={(e) => setHoneypot(e.target.value)}
                className="hidden"
                aria-hidden="true"
              />

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                <label className="flex flex-col gap-1">
                  <span className="text-xs font-medium text-[var(--text-main)]">
                    {t.contact.form.nameLabel}
                  </span>
                  <input
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder={t.contact.form.namePlaceholder}
                    className={inputClass}
                  />
                </label>

                <label className="flex flex-col gap-1">
                  <span className="text-xs font-medium text-[var(--text-main)]">
                    {t.contact.form.emailLabel}
                  </span>
                  <input
                    type="email"
                    required
                    inputMode="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder={t.contact.form.emailPlaceholder}
                    className={inputClass}
                  />
                </label>
              </div>

              <label className="flex flex-col gap-1">
                <span className="text-xs font-medium text-[var(--text-main)]">
                  {t.contact.form.subjectLabel}
                </span>
                <input
                  type="text"
                  required
                  value={subject}
                  onChange={(e) => setSubject(e.target.value)}
                  placeholder={t.contact.form.subjectPlaceholder}
                  className={inputClass}
                />
              </label>

              <label className="flex flex-col gap-1">
                <span className="text-xs font-medium text-[var(--text-main)]">
                  {t.contact.form.messageLabel}
                </span>
                <textarea
                  rows={3}
                  required
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder={t.contact.form.messagePlaceholder}
                  className={`${inputClass} resize-y`}
                />
              </label>

              {status && (
                <div
                  role="status"
                  aria-live="polite"
                  className={`border-l-2 pl-3 py-1.5 text-xs sm:text-[13px] flex flex-col gap-2 ${
                    status.kind === 'error'
                      ? 'border-rose-400 text-rose-200'
                      : 'border-[#A855F7] text-[var(--text-main)]'
                  }`}
                >
                  <p>
                    {status.kind === 'error'
                      ? t.contact.form.errorMissing
                      : t.contact.form.readyText}
                  </p>
                  {status.mailtoHref && (
                    <div className="flex flex-wrap items-center gap-2">
                      <a
                        href={status.mailtoHref}
                        className="btn-primary text-xs min-h-[44px] px-3.5"
                      >
                        <Mail className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                        <span>{t.contact.form.openEmailApp}</span>
                      </a>
                      <button
                        type="button"
                        onClick={handleCopyMessage}
                        className="min-h-[44px] px-3 inline-flex items-center gap-1.5 text-xs font-medium text-[#C084FC] hover:text-white border border-white/15 rounded-lg transition-colors cursor-pointer"
                      >
                        {copied ? (
                          <>
                            <Check className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                            <span>{t.contact.form.copied}</span>
                          </>
                        ) : (
                          <>
                            <Copy className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                            <span>{t.contact.form.copyMessage}</span>
                          </>
                        )}
                      </button>
                    </div>
                  )}
                </div>
              )}

              <button type="submit" className="btn-primary w-full min-h-[44px] text-sm mt-0.5">
                <span>{t.contact.form.submitButton}</span>
                <Send className="w-4 h-4 shrink-0" aria-hidden="true" />
              </button>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
