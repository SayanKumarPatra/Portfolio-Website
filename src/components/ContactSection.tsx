import { Calendar, Mail, Send } from 'lucide-react';
import { type FormEvent, useState } from 'react';
import { PORTFOLIO_CONFIG } from '../config/portfolio';

export function ContactSection() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');
  const [honeypot, setHoneypot] = useState('');
  const [feedback, setFeedback] = useState<{ type: 'error' | 'success'; text: string } | null>(
    null
  );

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

    // On mobile, subject input is hidden so default to a clean inquiry subject if empty
    const effectiveSubject = trimmedSubject || 'Portfolio Inquiry';

    if (!trimmedName || !emailValid || !trimmedMessage || (window.innerWidth >= 768 && !effectiveSubject)) {
      setFeedback({
        type: 'error',
        text: 'Please complete all required fields with a valid email address.',
      });
      return;
    }

    setFeedback({
      type: 'success',
      text: 'Message validated. Configure your backend endpoint or Firebase Cloud Function to deliver submissions.',
    });
    setName('');
    setEmail('');
    setSubject('');
    setMessage('');
  };

  return (
    <section
      id="contact"
      className="max-w-6xl mx-auto px-gutter-md md:px-gutter-xl py-section-mobile md:py-section"
    >
      <div className="grid grid-cols-1 md:grid-cols-12 gap-gutter-md md:gap-gutter-xl items-start">
        <div className="md:col-span-5 flex flex-col gap-gutter-xs md:gap-gutter-md">
          <span className="font-mono text-mono-sm text-dark-primary">GET IN TOUCH</span>
          <h2 className="font-headline text-display-md-mobile md:text-display-md text-dark-on-surface">
            Let&apos;s Connect
          </h2>
          <p className="hidden md:block font-body text-body-md text-dark-on-surface-variant text-pretty">
            Open to full-stack development roles, freelance web projects, and technical
            collaborations. Send a message directly using the form.
          </p>

          {/* Meeting Booking Fallback / Configured Link */}
          <div className="hidden md:flex p-gutter-lg rounded-lg bg-dark-surface-container border border-dark-outline-variant flex-col gap-gutter-sm">
            <div className="flex items-center gap-gutter-sm text-dark-primary">
              <Calendar className="w-4 h-4" aria-hidden="true" />
              <h3 className="font-title text-title-md text-dark-on-surface">
                Schedule a Discussion
              </h3>
            </div>
            {PORTFOLIO_CONFIG.bookingUrl ? (
              <a
                href={PORTFOLIO_CONFIG.bookingUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="self-start inline-flex items-center gap-gutter-sm px-gutter-md py-2 rounded bg-dark-primary-container text-dark-on-primary-container font-label text-label-md hover:bg-violet-glow transition-colors duration-state-change"
              >
                <Calendar className="w-4 h-4" aria-hidden="true" />
                <span>Book a Call</span>
              </a>
            ) : (
              <p className="font-body text-body-sm text-dark-on-surface-variant">
                Use the contact form to coordinate a call or technical interview. Add a Calendly
                URL in config to enable one-click booking.
              </p>
            )}
          </div>
        </div>

        <div className="md:col-span-7">
          <form
            id="contact-form"
            noValidate
            onSubmit={handleSubmit}
            className="p-gutter-md md:p-gutter-xl rounded-lg bg-dark-surface-container border border-dark-outline-variant flex flex-col gap-gutter-md"
          >
            {/* Honeypot field for spam protection */}
            <input
              type="text"
              name="website"
              tabIndex={-1}
              autoComplete="off"
              value={honeypot}
              onChange={(e) => setHoneypot(e.target.value)}
              className="hidden"
              aria-hidden="true"
            />

            <div className="grid grid-cols-1 md:grid-cols-2 gap-gutter-md">
              <label className="flex flex-col gap-gutter-xs">
                <span className="font-label text-label-md text-dark-on-surface">Full Name</span>
                <input
                  id="contact-name"
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Your full name"
                  className="w-full px-3 md:px-3.5 py-2.5 rounded bg-dark-surface-container-lowest border border-dark-outline-variant text-dark-on-surface placeholder-dark-outline font-body text-body-md focus:outline-none focus:border-dark-primary focus:ring-1 focus:ring-dark-primary"
                />
              </label>

              <label className="flex flex-col gap-gutter-xs">
                <span className="font-label text-label-md text-dark-on-surface">Email Address</span>
                <div className="relative flex items-center">
                  <span
                    aria-hidden="true"
                    className="hidden md:flex absolute left-3.5 text-dark-on-surface-variant pointer-events-none items-center"
                  >
                    <Mail className="w-4 h-4" />
                  </span>
                  <input
                    id="contact-email"
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@company.com"
                    inputMode="email"
                    className="w-full px-3 md:pl-10 md:pr-3.5 py-2.5 rounded bg-dark-surface-container-lowest border border-dark-outline-variant text-dark-on-surface placeholder-dark-outline font-body text-body-md focus:outline-none focus:border-dark-primary focus:ring-1 focus:ring-dark-primary"
                  />
                </div>
              </label>
            </div>

            <label className="hidden md:flex flex-col gap-gutter-xs">
              <span className="font-label text-label-md text-dark-on-surface">Subject</span>
              <input
                id="contact-subject"
                type="text"
                required
                value={subject}
                onChange={(e) => setSubject(e.target.value)}
                placeholder="Project inquiry or role discussion"
                className="w-full px-3.5 py-2.5 rounded bg-dark-surface-container-lowest border border-dark-outline-variant text-dark-on-surface placeholder-dark-outline font-body text-body-md focus:outline-none focus:border-dark-primary focus:ring-1 focus:ring-dark-primary"
              />
            </label>

            <label className="flex flex-col gap-gutter-xs">
              <span className="font-label text-label-md text-dark-on-surface">Message</span>
              <textarea
                id="contact-message"
                rows={4}
                required
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Share project details, timeline, or questions..."
                className="w-full px-3 md:px-3.5 py-2.5 rounded bg-dark-surface-container-lowest border border-dark-outline-variant text-dark-on-surface placeholder-dark-outline font-body text-body-md focus:outline-none focus:border-dark-primary focus:ring-1 focus:ring-dark-primary"
              />
            </label>

            {feedback && (
              <div
                id="contact-feedback"
                role="status"
                aria-live="polite"
                className={`font-body text-body-sm ${
                  feedback.type === 'error' ? 'text-dark-error' : 'text-dark-primary'
                }`}
              >
                {feedback.text}
              </div>
            )}

            <div className="flex items-center md:justify-end pt-gutter-xs">
              <button
                type="submit"
                className="w-full md:w-auto inline-flex items-center justify-center gap-gutter-sm px-gutter-md md:px-gutter-lg py-3 rounded bg-dark-primary-container text-dark-on-primary-container font-label text-label-lg hover:bg-violet-glow transition-colors duration-state-change ease-state-change focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-dark-primary"
              >
                <Send className="w-4 h-4" aria-hidden="true" />
                <span>Send Message</span>
              </button>
            </div>
          </form>
        </div>
      </div>
    </section>
  );
}
