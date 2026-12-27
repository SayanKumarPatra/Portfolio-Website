import { Award, ChevronRight, ExternalLink, FileText, Image as ImageIcon, X } from 'lucide-react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { useEffect, useMemo, useState } from 'react';
import { PORTFOLIO_DATA } from '../config/portfolio';
import { useLanguage } from '../context/LanguageContext';
import { usePortfolioCertificates } from '../hooks/usePortfolioCertificates';
import { LeftSectionHeading } from './SketchAccents';

interface SelectedCertificate {
  id: string;
  title: string;
  issuer: string;
  details: string;
  issueDate?: string;
  credentialUrl?: string;
  imageUrl?: string;
}

export function CertificationsSection() {
  const { t } = useLanguage();
  const prefersReducedMotion = useReducedMotion();
  const { liveCertificates } = usePortfolioCertificates();
  const [selectedCert, setSelectedCert] = useState<SelectedCertificate | null>(null);

  useEffect(() => {
    if (!selectedCert) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSelectedCert(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [selectedCert]);

  const visibleCerts = useMemo(() => {
    const staticCerts = t.certifications.items
      .filter((cert) => !cert.isPlaceholder)
      .map((cert) => {
        const rawCert = PORTFOLIO_DATA.certifications.find((c) => c.id === cert.id);
        return {
          id: cert.id,
          title: cert.title,
          issuer: cert.issuer,
          summary: cert.summary,
          details: cert.details,
          issueDate: undefined as string | undefined,
          credentialUrl: undefined as string | undefined,
          imageUrl: rawCert?.imageUrl,
        };
      });

    if (liveCertificates.length === 0) return staticCerts;

    const liveById = new Map(liveCertificates.map((c) => [c.id, c]));
    const mergedStatic = staticCerts.map((item) => {
      const override = liveById.get(item.id);
      if (!override) return item;
      liveById.delete(item.id);
      return {
        ...item,
        title: override.title || item.title,
        issuer: override.issuer || item.issuer,
        summary: override.summary || item.summary,
        details: override.details || item.details,
        issueDate: override.issueDate,
        credentialUrl: override.credentialUrl,
        imageUrl: override.imageUrl || item.imageUrl,
      };
    });

    const extraLive = Array.from(liveById.values()).map((c) => ({
      id: c.id,
      title: c.title,
      issuer: c.issuer,
      summary: c.summary,
      details: c.details,
      issueDate: c.issueDate,
      credentialUrl: c.credentialUrl,
      imageUrl: c.imageUrl,
    }));

    return [...extraLive, ...mergedStatic];
  }, [t.certifications.items, liveCertificates]);

  return (
    <section id="certifications" className="py-3 sm:py-4 px-4 sm:px-6 lg:px-8">
      <div className="max-w-5xl mx-auto flex flex-col gap-3">
        <LeftSectionHeading
          prefix={t.certifications.titlePrefix.trim()}
          accent={t.certifications.titleAccent}
        />

        {/* Compact borderless hairline list */}
        <ul className="flex flex-col border-t border-white/10">
          {visibleCerts.map((cert, index) => (
            <motion.li
              key={cert.id}
              initial={prefersReducedMotion ? false : { opacity: 0, y: 8 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 'some' }}
              transition={{
                duration: prefersReducedMotion ? 0 : 0.28,
                delay: prefersReducedMotion ? 0 : index * 0.04,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="border-b border-white/10"
            >
              <button
                type="button"
                onClick={() =>
                  setSelectedCert({
                    id: cert.id,
                    title: cert.title,
                    issuer: cert.issuer,
                    details: cert.details,
                    issueDate: cert.issueDate,
                    credentialUrl: cert.credentialUrl,
                    imageUrl: cert.imageUrl,
                  })
                }
                className="group w-full min-h-[44px] text-left py-2.5 sm:py-3 px-1 flex items-start justify-between gap-3 hover:bg-white/[0.03] active:opacity-75 transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#A855F7]/70"
              >
                <div className="flex items-start gap-2.5 min-w-0">
                  <div className="pt-0.5 shrink-0 text-amber-300">
                    {cert.imageUrl ? (
                      <FileText className="w-4 h-4" aria-hidden="true" />
                    ) : (
                      <Award className="w-4 h-4" aria-hidden="true" />
                    )}
                  </div>

                    <div className="flex flex-col gap-0.5 min-w-0">
                      <h3 className="font-display font-semibold text-sm sm:text-[15px] text-[var(--text-main)] leading-snug">
                        {cert.title}
                      </h3>
                      <p className="text-[11px] font-medium text-[#C084FC]">{cert.issuer}</p>
                      <p className="text-xs sm:text-[13px] text-[var(--text-muted)] leading-snug">
                        {cert.summary}
                      </p>
                    </div>
                  </div>

                <ChevronRight
                  className="w-4 h-4 text-white/40 group-hover:text-[#C084FC] group-hover:translate-x-0.5 transition-all shrink-0 mt-1"
                  aria-hidden="true"
                />
              </button>
            </motion.li>
          ))}
        </ul>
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
            transition={{ duration: prefersReducedMotion ? 0 : 0.16 }}
            onClick={(e) => {
              if (e.target === e.currentTarget) setSelectedCert(null);
            }}
            className="fixed inset-0 z-50 bg-[var(--surface-overlay)] backdrop-blur-md flex items-center justify-center p-4"
          >
            <motion.div
              initial={prefersReducedMotion ? false : { opacity: 0, scale: 0.96, y: 8 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, scale: 0.96, y: 8 }}
              transition={{ duration: prefersReducedMotion ? 0 : 0.22, ease: [0.16, 1, 0.3, 1] }}
              className="w-full max-w-lg rounded-2xl bg-[#0D0A1A] border border-white/15 p-4 sm:p-5 flex flex-col gap-3 shadow-2xl"
            >
              <div className="flex items-start justify-between gap-3 pb-2.5 border-b border-white/10">
                <div className="min-w-0">
                  <p className="text-xs font-medium text-[#C084FC]">
                    {selectedCert.issuer}
                    {selectedCert.issueDate ? ` · ${selectedCert.issueDate}` : ''}
                  </p>
                  <h3
                    id="cert-modal-title"
                    className="font-display font-bold text-base sm:text-lg text-[var(--text-main)] mt-0.5 leading-snug"
                  >
                    {selectedCert.title}
                  </h3>
                </div>
                <button
                  type="button"
                  aria-label={t.common.close}
                  onClick={() => setSelectedCert(null)}
                  className="min-w-[44px] min-h-[44px] -mr-2 -mt-2 flex items-center justify-center rounded-lg text-white/70 hover:text-white hover:bg-white/[0.06] transition-colors cursor-pointer"
                >
                  <X className="w-4 h-4" aria-hidden="true" />
                </button>
              </div>

              {selectedCert.imageUrl ? (
                <img
                  src={selectedCert.imageUrl}
                  alt={selectedCert.title}
                  referrerPolicy="no-referrer"
                  className="w-full rounded-xl border border-white/10 object-contain max-h-72 bg-black/30"
                />
              ) : (
                <div className="w-full rounded-xl border border-dashed border-white/20 bg-white/[0.02] py-6 px-4 flex flex-col items-center justify-center text-center gap-2">
                  <ImageIcon className="w-6 h-6 text-[#C084FC]" aria-hidden="true" />
                  <p className="text-xs font-semibold text-[var(--text-main)]">
                    {t.certifications.modalSlotTitle}
                  </p>
                  <p className="text-[11px] text-[var(--text-muted)] max-w-xs">
                    {t.certifications.modalSlotHint}
                  </p>
                </div>
              )}

              <p className="text-xs sm:text-[13px] text-[var(--text-muted)] leading-relaxed">
                {selectedCert.details}
              </p>

              {selectedCert.credentialUrl && (
                <a
                  href={selectedCert.credentialUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="self-start inline-flex items-center gap-1.5 text-xs font-semibold text-[#C084FC] hover:text-white transition-colors"
                >
                  <span>View Credential</span>
                  <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                </a>
              )}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
