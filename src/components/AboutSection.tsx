import { Compass, Download, GraduationCap, MapPin, Sparkles, User } from 'lucide-react';
import { motion } from 'motion/react';
import { PORTFOLIO_DATA } from '../config/portfolio';
import { useLanguage } from '../context/LanguageContext';

function FactIcon({ keyName }: { keyName: 'from' | 'education' | 'college' | 'interest' | 'goal' }) {
  const cls = 'w-4 h-4 text-[var(--accent-text)] shrink-0';
  if (keyName === 'from') return <MapPin className={cls} aria-hidden="true" />;
  if (keyName === 'education' || keyName === 'college')
    return <GraduationCap className={cls} aria-hidden="true" />;
  if (keyName === 'interest') return <Sparkles className={cls} aria-hidden="true" />;
  return <Compass className={cls} aria-hidden="true" />;
}

interface AboutSectionProps {
  onNavigate: (sectionId: string) => void;
}

export function AboutSection({ onNavigate }: AboutSectionProps) {
  const { t } = useLanguage();
  const resumeUrl = PORTFOLIO_DATA.owner.resumeUrl.trim();

  return (
    <section id="about" className="py-4 sm:py-5 lg:py-6 px-4 sm:px-6 lg:px-8">
      <div className="max-w-5xl mx-auto flex flex-col gap-3.5 sm:gap-4 lg:gap-5">
        {/* Centered Header */}
        <div className="flex flex-col items-center text-center gap-1.5">
          <div className="flex items-center justify-center gap-3.5 sm:gap-5">
            <span
              aria-hidden="true"
              className="w-10 sm:w-16 h-[1px] bg-gradient-to-r from-transparent to-[var(--accent-primary)]/60"
            />
            <h2 className="font-display font-bold text-2xl sm:text-3xl lg:text-4xl text-[var(--text-main)]">
              {t.about.titlePrefix}{' '}
              <span className="text-purple-accent">{t.about.titleAccent}</span>
            </h2>
            <span
              aria-hidden="true"
              className="w-10 sm:w-16 h-[1px] bg-gradient-to-l from-transparent to-[var(--accent-primary)]/60"
            />
          </div>
          <p className="text-xs sm:text-sm text-[var(--text-muted)]">{t.about.subtitle}</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 lg:gap-6 items-center">
          {/* Portrait Showcase */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-40px' }}
            transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-5 flex justify-center relative"
          >
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-4 rounded-3xl bg-gradient-to-br from-[#8B3DFF]/35 to-[#3B82F6]/30 blur-3xl"
            />
            <div className="portrait-neon-frame relative z-10 p-[2px] rounded-3xl">
              <div className="rounded-[22px] overflow-hidden bg-[#0E0B30]">
                <img
                  src={PORTFOLIO_DATA.owner.portraitUrl}
                  alt={t.common.ownerFullName}
                  loading="lazy"
                  referrerPolicy="no-referrer"
                  className="w-48 sm:w-60 lg:w-[290px] aspect-[4/5] object-cover object-top block"
                />
              </div>
            </div>
          </motion.div>

          {/* Identity & Personal Snapshot Card */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-40px' }}
            transition={{ duration: 0.35, delay: 0.05, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-7 glass-card rounded-2xl p-4 sm:p-5 flex flex-col gap-3"
          >
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-[var(--accent-soft-bg)] border border-[var(--accent-soft-border)] flex items-center justify-center shrink-0">
                <User className="w-5 h-5 text-[var(--accent-text)]" aria-hidden="true" />
              </div>
              <h3 className="font-display font-bold text-xl sm:text-2xl text-[var(--text-main)]">
                {t.about.greeting}
              </h3>
            </div>

            <p className="text-sm sm:text-base text-[var(--text-muted)] leading-relaxed">
              {t.about.bio}
            </p>

            {/* Quick Facts Rows */}
            <dl className="flex flex-col divide-y divide-[var(--border-subtle)] border-t border-[var(--border-subtle)] pt-2">
              {t.about.facts.map((fact) => (
                <div
                  key={fact.key}
                  className="py-2.5 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-1 sm:gap-4"
                >
                  <dt className="inline-flex items-center gap-2 text-xs sm:text-sm font-medium text-[var(--text-muted)] shrink-0">
                    <FactIcon keyName={fact.key} />
                    <span>{fact.label}</span>
                  </dt>
                  <dd className="text-xs sm:text-sm font-semibold text-[var(--text-main)] sm:text-right">
                    {fact.value}
                  </dd>
                </div>
              ))}
            </dl>

            {/* Consistent Professional Action Buttons */}
            <div className="flex flex-wrap items-center gap-2.5 pt-1">
              {resumeUrl ? (
                <a href={resumeUrl} download className="btn-primary text-xs sm:text-sm">
                  <Download className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span>{t.about.downloadCv}</span>
                </a>
              ) : (
                <a
                  href="#story"
                  onClick={() => onNavigate('story')}
                  className="btn-primary text-xs sm:text-sm"
                >
                  <span>{t.about.readStory}</span>
                </a>
              )}

              <a
                href="#contact"
                onClick={() => onNavigate('contact')}
                className="btn-outline text-xs sm:text-sm"
              >
                <span>{t.about.getInTouch}</span>
              </a>

              {!resumeUrl && (
                <span className="text-[11px] text-[var(--text-subtle)]">
                  {t.about.cvPendingNote}
                </span>
              )}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
