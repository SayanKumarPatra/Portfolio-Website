import { Check, Copy, Mail, MapPin, Phone, Send } from 'lucide-react';
import { type FormEvent, useState } from 'react';
import { PORTFOLIO_DATA } from '../config/portfolio';
import { useLanguage } from '../context/LanguageContext';
import { SocialIconsRow } from './SocialIconsRow';

export function ContactSection() {
  const { t } = useLanguage();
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

  return (
    <section id="contact" className="py-7 sm:py-10 lg:py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-5xl mx-auto flex flex-col gap-5 sm:gap-7">
        {/* Centered Header */}
        <div className="flex flex-col items-center text-center gap-1.5">
          <div className="flex items-center justify-center gap-3.5 sm:gap-5">
            <span
              aria-hidden="true"
              className="w-10 sm:w-16 h-[1px] bg-gradient-to-r from-transparent to-[var(--accent-primary)]/60"
            />
            <h2 className="font-display font-bold text-2xl sm:text-3xl lg:text-4xl text-[var(--text-main)]">
              {t.contact.titlePrefix}{' '}
              <span className="text-purple-accent">{t.contact.titleAccent}</span>
            </h2>
            <span
              aria-hidden="true"
              className="w-10 sm:w-16 h-[1px] bg-gradient-to-l from-transparent to-[var(--accent-primary)]/60"
            />
          </div>
          <p className="text-xs sm:text-sm text-[var(--text-muted)]">{t.contact.subtitle}</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
          {/* Left Column: Direct Contact Info + Connect With Me Socials */}
          <div className="lg:col-span-5 flex flex-col gap-3">
            <a
              href={PORTFOLIO_DATA.owner.mobileHref}
              className="glass-card-interactive rounded-2xl p-4 flex items-center gap-3.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-text)]"
            >
              <div className="w-10 h-10 rounded-xl bg-[var(--accent-soft-bg)] border border-[var(--accent-soft-border)] flex items-center justify-center shrink-0">
                <Phone className="w-5 h-5 text-[var(--accent-text)]" aria-hidden="true" />
              </div>
              <div className="min-w-0">
                <p className="text-xs font-medium text-[var(--text-muted)]">
                  {t.contact.mobileLabel}
                </p>
                <p className="text-sm sm:text-base font-semibold text-[var(--text-main)] tabular-nums font-mono">
                  {PORTFOLIO_DATA.owner.mobile}
                </p>
              </div>
            </a>

            <a
              href={PORTFOLIO_DATA.owner.emailHref}
              className="glass-card-interactive rounded-2xl p-4 flex items-center gap-3.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-text)]"
            >
              <div className="w-10 h-10 rounded-xl bg-[var(--accent-soft-bg)] border border-[var(--accent-soft-border)] flex items-center justify-center shrink-0">
                <Mail className="w-5 h-5 text-[var(--accent-text)]" aria-hidden="true" />
              </div>
              <div className="min-w-0">
                <p className="text-xs font-medium text-[var(--text-muted)]">
                  {t.contact.emailLabel}
                </p>
                <p className="text-sm font-semibold text-[var(--text-main)] break-all font-mono">
                  {PORTFOLIO_DATA.owner.email}
                </p>
              </div>
            </a>

            <div className="glass-card rounded-2xl p-4 flex items-start gap-3.5">
              <div className="w-10 h-10 rounded-xl bg-[var(--accent-soft-bg)] border border-[var(--accent-soft-border)] flex items-center justify-center shrink-0 mt-0.5">
                <MapPin className="w-5 h-5 text-[var(--accent-text)]" aria-hidden="true" />
              </div>
              <div className="min-w-0">
                <p className="text-xs font-medium text-[var(--text-muted)]">
                  {t.contact.addressLabel}
                </p>
                <p className="text-xs sm:text-sm text-[var(--text-main)] leading-relaxed mt-0.5">
                  {t.contact.addressFormatted}
                </p>
              </div>
            </div>

            <div className="glass-card rounded-2xl p-5 flex flex-col items-center text-center gap-3.5">
              <h3 className="font-display font-semibold text-base text-[var(--text-main)]">
                {t.contact.connectHeading}
              </h3>
              <SocialIconsRow size="md" colored />
            </div>
          </div>

          {/* Right Column: Contact Form */}
          <div className="lg:col-span-7">
            <form
              onSubmit={handleSubmit}
              noValidate
              className="glass-card rounded-2xl p-4 sm:p-6 flex flex-col gap-3.5"
            >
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

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                <label className="flex flex-col gap-1.5">
                  <span className="text-xs font-semibold text-[var(--text-main)]">
                    {t.contact.form.nameLabel}
                  </span>
                  <input
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder={t.contact.form.namePlaceholder}
                    className="w-full px-3.5 py-2.5 rounded-xl bg-[var(--surface-subtle-bg)] border border-[var(--border-subtle)] text-sm text-[var(--text-main)] placeholder:text-[var(--text-subtle)] focus:outline-none focus:border-[var(--accent-primary)] focus:ring-1 focus:ring-[var(--accent-primary)] transition-colors"
                  />
                </label>

                <label className="flex flex-col gap-1.5">
                  <span className="text-xs font-semibold text-[var(--text-main)]">
                    {t.contact.form.emailLabel}
                  </span>
                  <input
                    type="email"
                    required
                    inputMode="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder={t.contact.form.emailPlaceholder}
                    className="w-full px-3.5 py-2.5 rounded-xl bg-[var(--surface-subtle-bg)] border border-[var(--border-subtle)] text-sm text-[var(--text-main)] placeholder:text-[var(--text-subtle)] focus:outline-none focus:border-[var(--accent-primary)] focus:ring-1 focus:ring-[var(--accent-primary)] transition-colors"
                  />
                </label>
              </div>

              <label className="flex flex-col gap-1.5">
                <span className="text-xs font-semibold text-[var(--text-main)]">
                  {t.contact.form.subjectLabel}
                </span>
                <input
                  type="text"
                  required
                  value={subject}
                  onChange={(e) => setSubject(e.target.value)}
                  placeholder={t.contact.form.subjectPlaceholder}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-[var(--surface-subtle-bg)] border border-[var(--border-subtle)] text-sm text-[var(--text-main)] placeholder:text-[var(--text-subtle)] focus:outline-none focus:border-[var(--accent-primary)] focus:ring-1 focus:ring-[var(--accent-primary)] transition-colors"
                />
              </label>

              <label className="flex flex-col gap-1.5">
                <span className="text-xs font-semibold text-[var(--text-main)]">
                  {t.contact.form.messageLabel}
                </span>
                <textarea
                  rows={4}
                  required
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder={t.contact.form.messagePlaceholder}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-[var(--surface-subtle-bg)] border border-[var(--border-subtle)] text-sm text-[var(--text-main)] placeholder:text-[var(--text-subtle)] focus:outline-none focus:border-[var(--accent-primary)] focus:ring-1 focus:ring-[var(--accent-primary)] resize-y transition-colors"
                />
              </label>

              {status && (
                <div
                  role="status"
                  aria-live="polite"
                  className={`rounded-xl p-3.5 text-xs sm:text-sm flex flex-col gap-2.5 border ${
                    status.kind === 'error'
                      ? 'bg-rose-50 border-rose-300 text-rose-800 dark:bg-rose-950/40 dark:border-rose-400/40 dark:text-rose-200'
                      : 'surface-subtle text-[var(--text-main)]'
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
                        className="btn-primary text-xs min-h-[36px] px-3.5"
                      >
                        <Mail className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                        <span>{t.contact.form.openEmailApp}</span>
                      </a>
                      <button
                        type="button"
                        onClick={handleCopyMessage}
                        className="btn-outline text-xs min-h-[36px] px-3.5"
                      >
                        {copied ? (
                          <>
                            <Check className="w-3.5 h-3.5 text-[var(--accent-text)]" aria-hidden="true" />
                            <span>{t.contact.form.copied}</span>
                          </>
                        ) : (
                          <>
                            <Copy className="w-3.5 h-3.5 text-[var(--accent-text)]" aria-hidden="true" />
                            <span>{t.contact.form.copyMessage}</span>
                          </>
                        )}
                      </button>
                    </div>
                  )}
                </div>
              )}

              <button type="submit" className="btn-primary w-full text-sm">
                <span>{t.contact.form.submitButton}</span>
                <Send className="w-4 h-4 shrink-0" aria-hidden="true" />
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
