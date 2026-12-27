import { Check, Copy, Mail, MapPin, MessageCircle, Tag, User } from 'lucide-react';
import { type FormEvent, useState } from 'react';
import { PORTFOLIO_DATA } from '../config/portfolio';
import { useLanguage } from '../context/LanguageContext';
import FoldSend from './FoldSend';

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

  const handleFoldSend = async () => {
    const ok = processContactSubmit();
    if (!ok) {
      throw new Error('Please fill in all required fields with a valid email.');
    }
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

  const fieldRowClass =
    'flex items-center gap-2 border-b border-white/25 focus-within:border-[#A855F7] pb-1.5 transition-colors';
  const inputClass =
    'w-full min-w-0 bg-transparent border-0 p-0 text-[13px] sm:text-sm text-[var(--text-main)] placeholder:text-white/40 focus:outline-none';
  const labelClass =
    'text-[11px] font-medium text-white/60 group-focus-within:text-[#C084FC] transition-colors leading-none';

  return (
    <section id="contact" className="py-3 sm:py-4 px-4 sm:px-6 lg:px-8">
      <div className="max-w-2xl mx-auto flex flex-col gap-3 sm:gap-3.5">
        {/* Centered Contact Me heading */}
        <div className="relative flex flex-col items-center text-center gap-0.5">
          <h2 className="font-display font-bold text-[22px] sm:text-[26px] text-[var(--text-main)] leading-tight">
            {t.contact.titlePrefix}{' '}
            <span className="text-purple-accent">{t.contact.titleAccent}</span>
          </h2>
          <span
            aria-hidden="true"
            className="w-16 h-[2px] rounded-full bg-gradient-to-r from-[#A855F7]/70 via-[#C084FC] to-transparent -mt-0.5 mb-0.5"
          />
          <p className="text-xs sm:text-[13px] text-[var(--text-muted)] max-w-xl leading-relaxed pt-0.5">
            I am interested in working with any company that thinks my skill will be helpful for
            them. If you are looking for someone like me, please let me know. Or you can just
            &apos;say hi&apos; to me.
          </p>
        </div>

        {/* Minimal Contact Details (Email & Permanent Address only — Mobile removed) */}
        <div className="flex flex-col gap-2.5 pt-0.5">
          <a
            href={PORTFOLIO_DATA.owner.emailHref}
            className="group flex items-center gap-2.5 sm:gap-3 py-0.5 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#A855F7] rounded"
          >
            <span className="w-8 h-8 sm:w-9 sm:h-9 rounded-full bg-[#A855F7]/12 text-[#C084FC] flex items-center justify-center shrink-0">
              <Mail className="w-4 h-4" aria-hidden="true" />
            </span>
            <span aria-hidden="true" className="w-px h-7 bg-white/12 shrink-0" />
            <div className="min-w-0">
              <p className="text-[11px] sm:text-xs font-semibold text-white leading-tight">
                {t.contact.emailLabel}
              </p>
              <p className="text-xs sm:text-[13px] text-white/85 group-hover:text-[#D8B4FE] transition-colors break-all leading-snug">
                {PORTFOLIO_DATA.owner.email}
              </p>
            </div>
          </a>

          <div className="flex items-start gap-2.5 sm:gap-3 py-0.5">
            <span className="w-8 h-8 sm:w-9 sm:h-9 rounded-full bg-[#A855F7]/12 text-[#C084FC] flex items-center justify-center shrink-0 mt-0.5">
              <MapPin className="w-4 h-4" aria-hidden="true" />
            </span>
            <span aria-hidden="true" className="w-px h-9 bg-white/12 shrink-0 mt-0.5" />
            <div className="min-w-0">
              <p className="text-[11px] sm:text-xs font-semibold text-white leading-tight">
                {t.contact.addressLabel}
              </p>
              <p className="text-xs sm:text-[13px] text-white/80 leading-snug mt-0.5">
                {t.contact.addressFormatted}
              </p>
            </div>
          </div>
        </div>

        {/* Subtle divider with short purple center accent */}
        <div aria-hidden="true" className="flex items-center justify-center py-0.5">
          <span className="flex-1 h-px bg-gradient-to-r from-transparent to-white/15" />
          <span className="w-10 h-[3px] rounded-full bg-[#A855F7]/85 shrink-0" />
          <span className="flex-1 h-px bg-gradient-to-l from-transparent to-white/15" />
        </div>

        {/* Compact Minimal Underline Form */}
        <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-3 sm:gap-3.5">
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

          <div className="grid grid-cols-1 min-[360px]:grid-cols-2 gap-3 sm:gap-5">
            <label className="group flex flex-col gap-1 min-w-0">
              <span className={labelClass}>{t.contact.form.nameLabel}</span>
              <div className={fieldRowClass}>
                <User className="w-3.5 h-3.5 text-[#C084FC] shrink-0" aria-hidden="true" />
                <input
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder={t.contact.form.namePlaceholder}
                  className={inputClass}
                />
              </div>
            </label>

            <label className="group flex flex-col gap-1 min-w-0">
              <span className={labelClass}>{t.contact.form.emailLabel}</span>
              <div className={fieldRowClass}>
                <Mail className="w-3.5 h-3.5 text-[#C084FC] shrink-0" aria-hidden="true" />
                <input
                  type="email"
                  required
                  inputMode="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder={t.contact.form.emailPlaceholder}
                  className={inputClass}
                />
              </div>
            </label>
          </div>

          <label className="group flex flex-col gap-1">
            <span className={labelClass}>{t.contact.form.subjectLabel}</span>
            <div className={fieldRowClass}>
              <Tag className="w-3.5 h-3.5 text-[#C084FC] shrink-0" aria-hidden="true" />
              <input
                type="text"
                required
                value={subject}
                onChange={(e) => setSubject(e.target.value)}
                placeholder={t.contact.form.subjectPlaceholder}
                className={inputClass}
              />
            </div>
          </label>

          <label className="group flex flex-col gap-1">
            <span className={labelClass}>{t.contact.form.messageLabel}</span>
            <div className="flex items-start gap-2 border-b border-white/25 focus-within:border-[#A855F7] pb-1.5 transition-colors">
              <MessageCircle
                className="w-3.5 h-3.5 text-[#C084FC] shrink-0 mt-0.5"
                aria-hidden="true"
              />
              <textarea
                rows={2}
                required
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder={t.contact.form.messagePlaceholder}
                className={`${inputClass} min-h-[52px] sm:min-h-[64px] resize-y leading-snug`}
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
                    className="btn-primary text-xs min-h-[40px] px-3.5"
                  >
                    <Mail className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                    <span>{t.contact.form.openEmailApp}</span>
                  </a>
                  <button
                    type="button"
                    onClick={handleCopyMessage}
                    className="min-h-[40px] px-3 inline-flex items-center gap-1.5 text-xs font-medium text-[#C084FC] hover:text-white border border-white/15 rounded-lg transition-colors cursor-pointer"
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

          <div className="flex justify-center pt-1">
            <FoldSend
              onSend={handleFoldSend}
              label="Send Me a Message"
              pendingLabel="Sending"
              successLabel="Sent"
              retryLabel="Try again"
              background="linear-gradient(135deg, #a855f7 0%, #7c3aed 100%)"
              color="#ffffff"
              successColor="#8cd8b6"
              errorColor="#f29b91"
              width={216}
              height={46}
              radius={23}
              foldDuration={480}
              flightDuration={570}
              resetDelay={1700}
            />
          </div>
        </form>
      </div>
    </section>
  );
}
