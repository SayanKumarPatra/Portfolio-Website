import {
  Check,
  Copy,
  Facebook,
  Github,
  Instagram,
  Linkedin,
  Mail,
  MessageCircle,
  Send,
} from 'lucide-react';
import { type FormEvent, useEffect, useState } from 'react';
import { PORTFOLIO_DATA, type SocialLinkItem } from '../config/portfolio';

interface ContactSectionProps {
  prefilledSubject?: string;
}

function SocialIcon({ id }: { id: SocialLinkItem['id'] }) {
  const cls = 'w-4 h-4 text-[#D18BFF] shrink-0';
  switch (id) {
    case 'github':
      return <Github className={cls} aria-hidden="true" />;
    case 'email':
      return <Mail className={cls} aria-hidden="true" />;
    case 'linkedin':
      return <Linkedin className={cls} aria-hidden="true" />;
    case 'facebook':
      return <Facebook className={cls} aria-hidden="true" />;
    case 'instagram':
      return <Instagram className={cls} aria-hidden="true" />;
    case 'whatsapp':
      return <MessageCircle className={cls} aria-hidden="true" />;
  }
}

export function ContactSection({ prefilledSubject }: ContactSectionProps) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');
  const [honeypot, setHoneypot] = useState('');
  const [status, setStatus] = useState<{
    kind: 'error' | 'ready';
    text: string;
    formattedMessage?: string;
  } | null>(null);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (prefilledSubject) {
      setSubject(`Inquiry: ${prefilledSubject}`);
    }
  }, [prefilledSubject]);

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
        text: 'Please fill in your name, a valid email address, subject, and message.',
      });
      return;
    }

    const formatted = `Name: ${trimmedName}\nEmail: ${trimmedEmail}\nSubject: ${trimmedSubject}\n\n${trimmedMessage}`;

    setStatus({
      kind: 'ready',
      text: 'Form validated. Direct email delivery is not connected to a backend service yet—copy your formatted message below or connect a backend/email endpoint in ContactSection.',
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
    <section id="contact" className="py-10 sm:py-16 lg:py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto flex flex-col gap-8">
        <div className="flex flex-col items-center text-center gap-1.5">
          <div className="flex items-center justify-center gap-3.5 sm:gap-5">
            <span
              aria-hidden="true"
              className="w-10 sm:w-16 h-[1px] bg-gradient-to-r from-transparent to-[#B44CFF]/70"
            />
            <h2 className="font-display font-bold text-2xl sm:text-3xl lg:text-4xl text-white">
              Let&apos;s Work <span className="text-purple-accent">Together</span>
            </h2>
            <span
              aria-hidden="true"
              className="w-10 sm:w-16 h-[1px] bg-gradient-to-l from-transparent to-[#B44CFF]/70"
            />
          </div>
          <p className="text-xs sm:text-sm text-[#C9C5E8] max-w-lg">
            Have a project in mind? Let&apos;s connect and build something great.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-start">
          {/* Contact Form */}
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
                  placeholder="Website, web app, or collaboration inquiry"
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
                  placeholder="Tell me about your project idea, timeline, or goals..."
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
                  {status.formattedMessage && (
                    <div className="flex flex-wrap items-center gap-2">
                      <button
                        type="button"
                        onClick={handleCopyMessage}
                        className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#812BFF]/30 border border-[#D18BFF]/40 text-xs font-semibold text-white hover:bg-[#812BFF]/45 transition-colors"
                      >
                        {copied ? (
                          <>
                            <Check className="w-3.5 h-3.5 text-[#D18BFF]" aria-hidden="true" />
                            <span>Message Copied</span>
                          </>
                        ) : (
                          <>
                            <Copy className="w-3.5 h-3.5 text-[#D18BFF]" aria-hidden="true" />
                            <span>Copy Message</span>
                          </>
                        )}
                      </button>
                      <a
                        href={PORTFOLIO_DATA.owner.githubProfileUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#090923]/75 border border-[#B44CFF]/30 text-xs font-semibold text-white hover:border-[#D18BFF] transition-colors"
                      >
                        <Github className="w-3.5 h-3.5 text-[#D18BFF]" aria-hidden="true" />
                        <span>Connect on GitHub</span>
                      </a>
                    </div>
                  )}
                </div>
              )}

              <button
                type="submit"
                className="btn-purple-gradient w-full sm:w-auto sm:self-end inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full text-sm font-semibold text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D18BFF]"
              >
                <Send className="w-4 h-4" aria-hidden="true" />
                <span>Send Message</span>
              </button>
            </form>
          </div>

          {/* Direct Channels & Social Links (Verified GitHub + Honest Placeholders for unconfigured links) */}
          <div className="lg:col-span-5 glass-card rounded-2xl p-5 sm:p-6 flex flex-col gap-4">
            <div className="flex flex-col gap-1">
              <h3 className="font-display font-semibold text-lg text-white">
                Direct &amp; Social Channels
              </h3>
              <p className="text-xs sm:text-sm text-[#C9C5E8]">
                Verified links are active; remaining social URLs can be added in{' '}
                <span className="font-mono text-[#D18BFF]">src/config/portfolio.ts</span>.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-2.5">
              {PORTFOLIO_DATA.socials.map((item) => {
                const isConfigured = item.url.trim().length > 0;
                if (isConfigured) {
                  return (
                    <a
                      key={item.id}
                      href={item.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center justify-between gap-3 px-4 py-3 rounded-xl bg-[#090923]/75 border border-[#B44CFF]/30 hover:border-[#D18BFF] transition-colors"
                    >
                      <span className="flex items-center gap-3 min-w-0">
                        <SocialIcon id={item.id} />
                        <span className="text-sm font-semibold text-white">{item.label}</span>
                      </span>
                      <span className="text-xs font-mono text-[#D18BFF] truncate">
                        {item.displayValue}
                      </span>
                    </a>
                  );
                }

                return (
                  <div
                    key={item.id}
                    className="flex items-center justify-between gap-3 px-4 py-3 rounded-xl bg-[#090923]/45 border border-[#B44CFF]/15 opacity-80"
                  >
                    <span className="flex items-center gap-3 min-w-0">
                      <SocialIcon id={item.id} />
                      <span className="text-sm font-medium text-[#C9C5E8]">{item.label}</span>
                    </span>
                    <span className="text-[11px] font-mono text-[#C9C5E8]/65 truncate">
                      {item.displayValue}
                    </span>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
