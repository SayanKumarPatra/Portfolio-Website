import { Award, ChevronRight, FileText, Image as ImageIcon, X } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { useEffect, useState } from 'react';
import { PORTFOLIO_DATA } from '../config/portfolio';
import { useLanguage } from '../context/LanguageContext';

interface SelectedCertificate {
  id: string;
  title: string;
  issuer: string;
  details: string;
  imageUrl?: string;
}

export function CertificationsSection() {
  const { t } = useLanguage();
  const [selectedCert, setSelectedCert] = useState<SelectedCertificate | null>(null);

  useEffect(() => {
    if (!selectedCert) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSelectedCert(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [selectedCert]);

  return (
    <section id="certifications" className="py-4 sm:py-5 lg:py-6 px-4 sm:px-6 lg:px-8">
      <div className="max-w-5xl mx-auto flex flex-col gap-3.5 sm:gap-4 lg:gap-5">
        {/* Centered Header */}
        <div className="flex flex-col items-center text-center gap-1.5">
          <div className="flex items-center justify-center gap-3.5 sm:gap-5">
            <span
              aria-hidden="true"
              className="w-10 sm:w-16 h-[1px] bg-gradient-to-r from-transparent to-[var(--accent-primary)]/60"
            />
            <h2 className="font-display font-bold text-2xl sm:text-3xl lg:text-4xl text-[var(--text-main)]">
              {t.certifications.titlePrefix}
              <span className="text-purple-accent">{t.certifications.titleAccent}</span>
            </h2>
            <span
              aria-hidden="true"
              className="w-10 sm:w-16 h-[1px] bg-gradient-to-l from-transparent to-[var(--accent-primary)]/60"
            />
          </div>
          <p className="text-xs sm:text-sm text-[var(--text-muted)]">
            {t.certifications.subtitle}
          </p>
        </div>

        {/* Certification Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-3 sm:gap-3.5 lg:gap-4">
          {t.certifications.items.map((cert, index) => {
            const rawCert = PORTFOLIO_DATA.certifications[index];
            return (
              <motion.button
                key={cert.id}
                type="button"
                onClick={() =>
                  setSelectedCert({
                    id: cert.id,
                    title: cert.title,
                    issuer: cert.issuer,
                    details: cert.details,
                    imageUrl: rawCert?.imageUrl,
                  })
                }
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-40px' }}
                transition={{ duration: 0.3, delay: index * 0.05, ease: [0.16, 1, 0.3, 1] }}
                className="glass-card-interactive group w-full text-left rounded-2xl p-4 sm:p-5 flex items-start justify-between gap-3 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-text)]"
              >
                <div className="flex items-start gap-3.5 min-w-0">
                  <div
                    className={`w-11 h-11 rounded-xl flex items-center justify-center shrink-0 border ${
                      cert.isPlaceholder
                        ? 'bg-[var(--accent-soft-bg)] border-[var(--accent-soft-border)] text-[var(--accent-text)]'
                        : 'bg-amber-500/12 border-amber-500/30 text-amber-600 dark:text-amber-300'
                    }`}
                  >
                    {cert.isPlaceholder ? (
                      <FileText className="w-5 h-5" aria-hidden="true" />
                    ) : (
                      <Award className="w-5 h-5" aria-hidden="true" />
                    )}
                  </div>

                  <div className="flex flex-col gap-1 min-w-0">
                    <h3 className="font-display font-bold text-base text-[var(--text-main)] leading-snug">
                      {cert.title}
                    </h3>
                    <p className="text-[11px] font-medium text-[var(--accent-text)]">
                      {cert.issuer}
                    </p>
                    <p className="text-xs text-[var(--text-muted)] leading-relaxed mt-0.5">
                      {cert.summary}
                    </p>
                  </div>
                </div>

                <ChevronRight
                  className="w-4 h-4 text-[var(--text-muted)] group-hover:text-[var(--accent-text)] group-hover:translate-x-0.5 transition-all shrink-0 mt-1"
                  aria-hidden="true"
                />
              </motion.button>
            );
          })}
        </div>
      </div>

      {/* Certificate Detail Modal */}
      <AnimatePresence>
        {selectedCert && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-labelledby="cert-modal-title"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.16 }}
            onClick={(e) => {
              if (e.target === e.currentTarget) setSelectedCert(null);
            }}
            className="fixed inset-0 z-50 bg-[var(--surface-overlay)] backdrop-blur-md flex items-center justify-center p-4"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: 8 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 8 }}
              transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
              className="glass-card w-full max-w-lg rounded-2xl p-5 sm:p-6 flex flex-col gap-4"
            >
              <div className="flex items-start justify-between gap-3 pb-3 border-b border-[var(--border-subtle)]">
                <div>
                  <p className="text-xs font-medium text-[var(--accent-text)]">
                    {selectedCert.issuer}
                  </p>
                  <h3
                    id="cert-modal-title"
                    className="font-display font-bold text-lg sm:text-xl text-[var(--text-main)] mt-0.5"
                  >
                    {selectedCert.title}
                  </h3>
                </div>
                <button
                  type="button"
                  aria-label={t.common.close}
                  onClick={() => setSelectedCert(null)}
                  className="btn-icon"
                >
                  <X className="w-4 h-4" aria-hidden="true" />
                </button>
              </div>

              {selectedCert.imageUrl ? (
                <img
                  src={selectedCert.imageUrl}
                  alt={selectedCert.title}
                  referrerPolicy="no-referrer"
                  className="w-full rounded-xl border border-[var(--border-subtle)] object-contain max-h-72 bg-[var(--surface-subtle-bg)]"
                />
              ) : (
                <div className="w-full rounded-xl border border-dashed border-[var(--border-strong)] bg-[var(--surface-subtle-bg)] py-8 px-4 flex flex-col items-center justify-center text-center gap-2">
                  <ImageIcon className="w-7 h-7 text-[var(--accent-text)]" aria-hidden="true" />
                  <p className="text-xs font-semibold text-[var(--text-main)]">
                    {t.certifications.modalSlotTitle}
                  </p>
                  <p className="text-[11px] text-[var(--text-muted)] max-w-xs">
                    {t.certifications.modalSlotHint}
                  </p>
                </div>
              )}

              <p className="text-xs sm:text-sm text-[var(--text-muted)] leading-relaxed">
                {selectedCert.details}
              </p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
