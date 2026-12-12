import { Check, Copy, Mail, MapPin, Phone, Send } from 'lucide-react';
import { type FormEvent, useState } from 'react';
import { PORTFOLIO_DATA } from '../config/portfolio';
import { SocialIconsRow } from './SocialIconsRow';

export function ContactSection() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');
  const [honeypot, setHoneypot] = useState('');
  const [status, setStatus] = useState<{
    kind: 'error' | 'ready';
    text: string;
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
      setStatus({
        kind: 'error',
        text: 'Please fill in your full name, a valid email address, subject, and message.',
      });
      return;
    }

    const formatted = `Name: ${trimmedName}\nEmail: ${trimmedEmail}\nSubject: ${trimmedSubject}\n\n${trimmedMessage}`;
    const mailtoHref = `mailto:${PORTFOLIO_DATA.owner.email}?subject=${encodeURIComponent(
      trimmedSubject
    )}&body=${encodeURIComponent(formatted)}`;

    setStatus({
      kind: 'ready',
      text: 'Your message is validated and ready. Open it in your email app to send directly to Sayan, or copy the message below.',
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
    <section id="contact" className="py-12 sm:py-16 lg:py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-5xl mx-auto flex flex-col gap-7 sm:gap-10">
        {/* Centered Header matching Reference Screen 9 */}
        <div className="flex flex-col items-center text-center gap-1.5">
          <div className="flex items-center justify-center gap-3.5 sm:gap-5">
            <span
              aria-hidden="true"
              className="w-10 sm:w-16 h-[1px] bg-gradient-to-r from-transparent to-[#B44CFF]/70"
            />
            <h2 className="font-display font-bold text-2xl sm:text-3xl lg:text-4xl text-white">
              Contact <span className="text-purple-accent">Me</span>
            </h2>
            <span
              aria-hidden="true"
              className="w-10 sm:w-16 h-[1px] bg-gradient-to-l from-transparent to-[#B44CFF]/70"
            />
          </div>
          <p className="text-xs sm:text-sm text-[#C9C5E8]">
            Let&apos;s Connect &amp; Collaborate
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Left Column: Direct Contact Info + Connect With Me Socials (Matches Reference Screen 9) */}
          <div className="lg:col-span-5 flex flex-col gap-3.5">
            <a
              href={PORTFOLIO_DATA.owner.mobileHref}
              className="glass-card-interactive rounded-2xl p-4 flex items-center gap-3.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D18BFF]"
            >
              <div className="w-10 h-10 rounded-xl bg-[#812BFF]/20 border border-[#B44CFF]/35 flex items-center justify-center shrink-0">
                <Phone className="w-5 h-5 text-[#D18BFF]" aria-hidden="true" />
              </div>
              <div className="min-w-0">
                <p className="text-xs font-medium text-[#C9C5E8]">Mobile</p>
                <p className="text-sm sm:text-base font-semibold text-white tabular-nums">
                  {PORTFOLIO_DATA.owner.mobile}
                </p>
              </div>
            </a>

            <a
              href={PORTFOLIO_DATA.owner.emailHref}
              className="glass-card-interactive rounded-2xl p-4 flex items-center gap-3.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D18BFF]"
            >
              <div className="w-10 h-10 rounded-xl bg-[#812BFF]/20 border border-[#B44CFF]/35 flex items-center justify-center shrink-0">
                <Mail className="w-5 h-5 text-[#D18BFF]" aria-hidden="true" />
              </div>
              <div className="min-w-0">
                <p className="text-xs font-medium text-[#C9C5E8]">Email</p>
                <p className="text-sm font-semibold text-white break-all">
                  {PORTFOLIO_DATA.owner.email}
                </p>
              </div>
            </a>

            <div className="glass-card rounded-2xl p-4 flex items-start gap-3.5">
              <div className="w-10 h-10 rounded-xl bg-[#812BFF]/20 border border-[#B44CFF]/35 flex items-center justify-center shrink-0 mt-0.5">
                <MapPin className="w-5 h-5 text-[#D18BFF]" aria-hidden="true" />
              </div>
              <div className="min-w-0">
                <p className="text-xs font-medium text-[#C9C5E8]">Permanent Address</p>
                <p className="text-xs sm:text-sm text-white leading-relaxed mt-0.5">
                  {PORTFOLIO_DATA.owner.permanentAddress.formatted}
                </p>
              </div>
            </div>

            {/* Connect With Me Social Box */}
            <div className="glass-card rounded-2xl p-5 flex flex-col items-center text-center gap-3.5">
              <h3 className="font-display font-semibold text-base text-white">Connect With Me</h3>
              <SocialIconsRow size="md" colored />
            </div>
          </div>

          {/* Right Column: Contact Form */}
          <div className="lg:col-span-7">
            <form
              onSubmit={handleSubmit}
              noValidate
              className="glass-card rounded-2xl p-5 sm:p-7 flex flex-col gap-4"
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

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <label className="flex flex-col gap-1.5">
                  <span className="text-xs font-semibold text-white">Full Name</span>
                  <input
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Your full name"
                    className="w-full px-3.5 py-2.5 rounded-xl bg-[#090923]/80 border border-[#B44CFF]/25 text-sm text-white placeholder-[#C9C5E8]/50 focus:outline-none focus:border-[#D18BFF] focus:ring-1 focus:ring-[#D18BFF]"
                  />
                </label>

                <label className="flex flex-col gap-1.5">
                  <span className="text-xs font-semibold text-white">Email Address</span>
                  <input
                    type="email"
                    required
                    inputMode="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@example.com"
                    className="w-full px-3.5 py-2.5 rounded-xl bg-[#090923]/80 border border-[#B44CFF]/25 text-sm text-white placeholder-[#C9C5E8]/50 focus:outline-none focus:border-[#D18BFF] focus:ring-1 focus:ring-[#D18BFF]"
                  />
                </label>
              </div>

              <label className="flex flex-col gap-1.5">
                <span className="text-xs font-semibold text-white">Subject</span>
                <input
                  type="text"
                  required
                  value={subject}
                  onChange={(e) => setSubject(e.target.value)}
                  placeholder="Project inquiry, collaboration, or greeting"
                  className="w-full px-3.5 py-2.5 rounded-xl bg-[#090923]/80 border border-[#B44CFF]/25 text-sm text-white placeholder-[#C9C5E8]/50 focus:outline-none focus:border-[#D18BFF] focus:ring-1 focus:ring-[#D18BFF]"
                />
              </label>

              <label className="flex flex-col gap-1.5">
                <span className="text-xs font-semibold text-white">Message</span>
                <textarea
                  rows={4}
                  required
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Write your message here..."
                  className="w-full px-3.5 py-2.5 rounded-xl bg-[#090923]/80 border border-[#B44CFF]/25 text-sm text-white placeholder-[#C9C5E8]/50 focus:outline-none focus:border-[#D18BFF] focus:ring-1 focus:ring-[#D18BFF] resize-y"
                />
              </label>

              {status && (
                <div
                  role="status"
                  aria-live="polite"
                  className={`rounded-xl p-3.5 text-xs sm:text-sm flex flex-col gap-2.5 border ${
                    status.kind === 'error'
                      ? 'bg-rose-950/40 border-rose-400/40 text-rose-200'
                      : 'bg-[#171044]/90 border-[#B44CFF]/40 text-[#E6E0FF]'
                  }`}
                >
                  <p>{status.text}</p>
                  {status.mailtoHref && (
                    <div className="flex flex-wrap items-center gap-2">
                      <a
                        href={status.mailtoHref}
                        className="btn-purple-gradient inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg text-xs font-semibold text-white"
                      >
                        <Mail className="w-3.5 h-3.5" aria-hidden="true" />
                        <span>Open in Email App</span>
                      </a>
                      <button
                        type="button"
                        onClick={handleCopyMessage}
                        className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#090923]/75 border border-[#B44CFF]/35 text-xs font-semibold text-white hover:border-[#D18BFF] transition-colors"
                      >
                        {copied ? (
                          <>
                            <Check className="w-3.5 h-3.5 text-[#D18BFF]" aria-hidden="true" />
                            <span>Copied</span>
                          </>
                        ) : (
                          <>
                            <Copy className="w-3.5 h-3.5 text-[#D18BFF]" aria-hidden="true" />
                            <span>Copy Message</span>
                          </>
                        )}
                      </button>
                    </div>
                  )}
                </div>
              )}

              <button
                type="submit"
                className="btn-purple-gradient w-full inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full text-sm font-semibold text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D18BFF]"
              >
                <span>Send Me a Message</span>
                <Send className="w-4 h-4" aria-hidden="true" />
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
