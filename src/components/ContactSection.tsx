import { Check, Copy, Mail, MessageCircle, Send, Tag, User } from 'lucide-react';
import { type FormEvent, useState } from 'react';
import { PORTFOLIO_DATA } from '../config/portfolio';
import { useLanguage } from '../context/LanguageContext';

function GmailBrandIcon({ className }: { className: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
      <path
        fill="#4285F4"
        d="M1 7.45L6 11.2V20H2.5C1.67 20 1 19.33 1 18.5V7.45Z"
      />
      <path
        fill="#34A853"
        d="M18 11.2L23 7.45V18.5C23 19.33 22.33 20 21.5 20H18V11.2Z"
      />
      <path
        fill="#FBBC04"
        d="M18 5.7L19.32 4.7C20.85 3.55 23 4.6 23 6.5V7.45L18 11.2V5.7Z"
      />
      <path
        fill="#EA4335"
        d="M6 5.7L12 10.2L18 5.7V11.2L12 15.7L6 11.2V5.7Z"
      />
      <path
        fill="#C5221F"
        d="M1 6.5C1 4.6 3.15 3.55 4.68 4.7L6 5.7V11.2L1 7.45V6.5Z"
      />
    </svg>
  );
}

function GoogleMapsPinIcon({ className }: { className: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
      <defs>
        <clipPath id="contact-gmaps-pin-clip">
          <path
            clipRule="evenodd"
            d="M12 2C7.8 2 4.4 5.4 4.4 9.6C4.4 15.1 12 22.5 12 22.5C12 22.5 19.6 15.1 19.6 9.6C19.6 5.4 16.2 2 12 2ZM12 12.6C10.34 12.6 9 11.26 9 9.6C9 7.94 10.34 6.6 12 6.6C13.66 6.6 15 7.94 15 9.6C15 11.26 13.66 12.6 12 12.6Z"
          />
        </clipPath>
      </defs>
      <g clipPath="url(#contact-gmaps-pin-clip)">
        <rect x="4" y="1.5" width="16" height="21.5" fill="#EA4335" />
        <path d="M12 1.5H20V11L12 9.6V1.5Z" fill="#4285F4" />
        <path d="M4 1.5H12V9.6L6.6 14.5L4 12V1.5Z" fill="#1A73E8" />
        <path d="M4 11.5L12 9.6L8.2 18.8L4 14V11.5Z" fill="#FBBC04" />
        <path d="M20 10.5L12 9.6L8.2 18.8L12 23L20 15.5V10.5Z" fill="#34A853" />
      </g>
    </svg>
  );
}

export function ContactSection() {
  const { t, language } = useLanguage();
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

  const processContactSubmit = (): boolean => {
    if (honeypot.trim().length > 0) {
      return false;
    }

    const trimmedName = name.trim();
    const trimmedEmail = email.trim();
    const trimmedSubject = subject.trim();
    const trimmedMessage = message.trim();
    const emailValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail);

    if (!trimmedName || !emailValid || !trimmedSubject || !trimmedMessage) {
      setStatus({ kind: 'error' });
      return false;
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
    return true;
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    processContactSubmit();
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

  const labelClass =
    'text-[12px] font-semibold text-[var(--text-main)] group-focus-within:text-[#D8B4FE] transition-colors leading-none';
  const inputClass =
    'flex-1 min-w-0 bg-transparent border-0 px-2.5 sm:px-3 py-1.5 text-[13px] sm:text-[13.5px] text-[var(--text-main)] placeholder:text-[var(--text-muted)]/65 focus:outline-none';
  const iconClass =
    'w-[15px] h-[15px] sm:w-4 sm:h-4 text-[var(--text-main)]/88 group-focus-within:text-[#D8B4FE] transition-colors';

  return (
    <section id="contact" className="pt-2 pb-1.5 sm:pt-3 sm:pb-2 px-3.5 sm:px-6 lg:px-8">
      <div className="max-w-2xl mx-auto flex flex-col gap-2 sm:gap-2.5">
        {/* Compact Left-aligned Heading */}
        <div className="flex flex-col items-start text-left gap-0.5">
          <h2 className="font-display font-bold text-[23px] sm:text-[28px] text-[var(--text-main)] leading-[1.12] tracking-[-0.02em]">
            {language === 'en' ? (
              <>
                Let’s work <span className="text-purple-accent">together.</span>
              </>
            ) : (
              <>
                {t.contact.titlePrefix}{' '}
                <span className="text-purple-accent">{t.contact.titleAccent}</span>
              </>
            )}
          </h2>
          <p className="text-[12.5px] sm:text-[13.5px] text-[var(--text-muted)] leading-snug">
            {language === 'en'
              ? 'Have a project in mind? Let’s talk.'
              : t.contact.subtitle}
          </p>
        </div>

        {/* Contact Details: Official Gmail & Google Maps Icons (no box/border) */}
        <div className="flex flex-col gap-1.5 sm:gap-2">
          <a
            href={PORTFOLIO_DATA.owner.emailHref}
            className="group flex items-center gap-2.5 sm:gap-3 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#A855F7] rounded-lg"
          >
            <span className="w-7 h-7 flex items-center justify-center shrink-0">
              <GmailBrandIcon className="w-6 h-6" />
            </span>
            <span aria-hidden="true" className="w-px h-6 bg-black/15 dark:bg-white/15 shrink-0" />
            <div className="min-w-0">
              <p className="text-[12px] font-semibold text-[var(--text-main)] leading-tight">
                {t.contact.emailLabel}
              </p>
              <p className="text-[12.5px] sm:text-[13px] text-[var(--text-muted)] group-hover:text-[#D8B4FE] transition-colors break-all leading-tight mt-0.5">
                {PORTFOLIO_DATA.owner.email}
              </p>
            </div>
          </a>

          <div className="flex items-start gap-2.5 sm:gap-3">
            <span className="w-7 h-7 flex items-center justify-center shrink-0 mt-0.5">
              <GoogleMapsPinIcon className="w-6 h-6" />
            </span>
            <span aria-hidden="true" className="w-px self-stretch min-h-[28px] bg-black/15 dark:bg-white/15 shrink-0 mt-0.5" />
            <div className="min-w-0">
              <p className="text-[12px] font-semibold text-[var(--text-main)] leading-tight">
                {t.contact.addressLabel}
              </p>
              <p className="text-[12px] sm:text-[12.5px] text-[var(--text-muted)] leading-snug">
                {t.contact.addressFormatted}
              </p>
            </div>
          </div>
        </div>

        {/* Compact divider with short purple center accent */}
        <div aria-hidden="true" className="flex items-center justify-center py-0">
          <span className="flex-1 h-px bg-gradient-to-r from-transparent to-black/15 dark:to-white/14" />
          <span className="w-10 h-[3px] rounded-full bg-[#A855F7] shrink-0 shadow-[0_0_10px_rgba(168,85,247,0.5)]" />
          <span className="flex-1 h-px bg-gradient-to-l from-transparent to-black/15 dark:to-white/14" />
        </div>

        {/* Compact Split-Compartment Dark Glass Contact Form */}
        <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-2">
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

          <div className="grid grid-cols-1 min-[360px]:grid-cols-2 gap-2 sm:gap-2.5">
            <label className="group flex flex-col gap-1 min-w-0">
              <span className={labelClass}>{t.contact.form.nameLabel}</span>
              <div className="contact-glass-field h-9 sm:h-10">
                <span className="contact-glass-icon-cap items-center" aria-hidden="true">
                  <User className={iconClass} />
                </span>
                <input
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder={language === 'en' ? 'Your name' : t.contact.form.namePlaceholder}
                  className={inputClass}
                />
              </div>
            </label>

            <label className="group flex flex-col gap-1 min-w-0">
              <span className={labelClass}>{t.contact.form.emailLabel}</span>
              <div className="contact-glass-field h-9 sm:h-10">
                <span className="contact-glass-icon-cap items-center" aria-hidden="true">
                  <Mail className={iconClass} />
                </span>
                <input
                  type="email"
                  required
                  inputMode="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder={language === 'en' ? 'Your email' : t.contact.form.emailPlaceholder}
                  className={inputClass}
                />
              </div>
            </label>
          </div>

          <label className="group flex flex-col gap-1">
            <span className={labelClass}>{t.contact.form.subjectLabel}</span>
            <div className="contact-glass-field h-9 sm:h-10">
              <span className="contact-glass-icon-cap items-center" aria-hidden="true">
                <Tag className={iconClass} />
              </span>
              <input
                type="text"
                required
                value={subject}
                onChange={(e) => setSubject(e.target.value)}
                placeholder={language === 'en' ? 'Project inquiry' : t.contact.form.subjectPlaceholder}
                className={inputClass}
              />
            </div>
          </label>

          <label className="group flex flex-col gap-1">
            <span className={labelClass}>{t.contact.form.messageLabel}</span>
            <div className="contact-glass-field">
              <span className="contact-glass-icon-cap items-start pt-2" aria-hidden="true">
                <MessageCircle className={iconClass} />
              </span>
              <textarea
                rows={2}
                required
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder={
                  language === 'en' ? 'Write your message...' : t.contact.form.messagePlaceholder
                }
                className={`${inputClass} min-h-[58px] sm:min-h-[66px] resize-y leading-snug`}
              />
            </div>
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
                    className="btn-primary text-xs min-h-[38px] px-3.5"
                  >
                    <Mail className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                    <span>{t.contact.form.openEmailApp}</span>
                  </a>
                  <button
                    type="button"
                    onClick={handleCopyMessage}
                    className="min-h-[38px] px-3 inline-flex items-center gap-1.5 text-xs font-medium text-[#C084FC] hover:text-white border border-white/15 rounded-lg transition-colors cursor-pointer"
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

          {/* Compact full-width vibrant purple Send Message button */}
          <button
            type="submit"
            className="mt-0.5 w-full h-10 sm:h-11 rounded-xl bg-gradient-to-r from-[#A855F7] via-[#8B5CF6] to-[#7C3AED] text-white text-[14px] sm:text-[15px] font-semibold tracking-[0.01em] inline-flex items-center justify-center gap-2 shadow-[inset_0_1px_0_rgba(255,255,255,0.28),0_8px_22px_-8px_rgba(124,58,237,0.68)] transition-all duration-200 hover:brightness-110 hover:-translate-y-px active:scale-[0.99] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D8B4FE] focus-visible:ring-offset-2 focus-visible:ring-offset-[#07061B] cursor-pointer"
          >
            <Send className="w-4 h-4 shrink-0" aria-hidden="true" />
            <span>{language === 'en' ? 'Send Message' : t.contact.form.submitButton}</span>
          </button>
        </form>
      </div>
    </section>
  );
}
