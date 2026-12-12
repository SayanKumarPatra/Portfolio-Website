import { Award, ChevronRight, FileText, Image as ImageIcon, X } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { useEffect, useState } from 'react';
import { PORTFOLIO_DATA, type CertificationItem } from '../config/portfolio';

export function CertificationsSection() {
  const [selectedCert, setSelectedCert] = useState<CertificationItem | null>(null);

  useEffect(() => {
    if (!selectedCert) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSelectedCert(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [selectedCert]);

  return (
    <section id="certifications" className="py-7 sm:py-10 lg:py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-5xl mx-auto flex flex-col gap-5 sm:gap-7">
        {/* Centered Header matching Reference Screen 6 */}
        <div className="flex flex-col items-center text-center gap-1.5">
          <div className="flex items-center justify-center gap-3.5 sm:gap-5">
            <span
              aria-hidden="true"
              className="w-10 sm:w-16 h-[1px] bg-gradient-to-r from-transparent to-[#B44CFF]/70"
            />
            <h2 className="font-display font-bold text-2xl sm:text-3xl lg:text-4xl text-white">
              Certifi<span className="text-purple-accent">cations</span>
            </h2>
            <span
              aria-hidden="true"
              className="w-10 sm:w-16 h-[1px] bg-gradient-to-l from-transparent to-[#B44CFF]/70"
            />
          </div>
          <p className="text-xs sm:text-sm text-[#C9C5E8]">
            My Learning &amp; Training — Select any card to preview details or certificate gallery
          </p>
        </div>

        {/* Certification Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-3.5 sm:gap-4 lg:gap-5">
          {PORTFOLIO_DATA.certifications.map((cert, index) => (
            <motion.button
              key={cert.id}
              type="button"
              onClick={() => setSelectedCert(cert)}
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ duration: 0.3, delay: index * 0.05, ease: [0.16, 1, 0.3, 1] }}
              className="glass-card-interactive group w-full text-left rounded-2xl p-4 sm:p-5 flex items-start justify-between gap-3 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D18BFF]"
            >
              <div className="flex items-start gap-3.5 min-w-0">
                <div
                  className={`w-11 h-11 rounded-xl flex items-center justify-center shrink-0 border ${
                    cert.isPlaceholder
                      ? 'bg-[#812BFF]/20 border-[#B44CFF]/30 text-[#D18BFF]'
                      : 'bg-amber-500/15 border-amber-400/35 text-amber-300'
                  }`}
                >
                  {cert.isPlaceholder ? (
                    <FileText className="w-5 h-5" aria-hidden="true" />
                  ) : (
                    <Award className="w-5 h-5" aria-hidden="true" />
                  )}
                </div>

                <div className="flex flex-col gap-1 min-w-0">
                  <h3 className="font-display font-bold text-base text-white leading-snug">
                    {cert.title}
                  </h3>
                  <p className="text-[11px] font-mono text-[#D18BFF]">{cert.issuer}</p>
                  <p className="text-xs text-[#C9C5E8] leading-relaxed mt-0.5">{cert.summary}</p>
                </div>
              </div>

              <ChevronRight
                className="w-4 h-4 text-[#C9C5E8] group-hover:text-[#D18BFF] group-hover:translate-x-0.5 transition-all shrink-0 mt-1"
                aria-hidden="true"
              />
            </motion.button>
          ))}
        </div>
      </div>

      {/* Certificate Gallery / Detail Lightbox Modal */}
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
            className="fixed inset-0 z-50 bg-[#050418]/85 backdrop-blur-md flex items-center justify-center p-4"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: 8 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 8 }}
              transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
              className="glass-card w-full max-w-lg rounded-2xl p-5 sm:p-6 flex flex-col gap-4"
            >
              <div className="flex items-start justify-between gap-3 pb-3 border-b border-[#B44CFF]/25">
                <div>
                  <p className="text-xs font-mono text-[#D18BFF]">{selectedCert.issuer}</p>
                  <h3
                    id="cert-modal-title"
                    className="font-display font-bold text-lg sm:text-xl text-white mt-0.5"
                  >
                    {selectedCert.title}
                  </h3>
                </div>
                <button
                  type="button"
                  aria-label="Close certificate preview"
                  onClick={() => setSelectedCert(null)}
                  className="w-9 h-9 rounded-xl bg-[#090923]/75 border border-[#B44CFF]/30 flex items-center justify-center text-white hover:border-[#D18BFF] transition-colors shrink-0"
                >
                  <X className="w-4 h-4" aria-hidden="true" />
                </button>
              </div>

              {selectedCert.imageUrl ? (
                <img
                  src={selectedCert.imageUrl}
                  alt={selectedCert.title}
                  referrerPolicy="no-referrer"
                  className="w-full rounded-xl border border-[#B44CFF]/25 object-contain max-h-72 bg-[#090923]"
                />
              ) : (
                <div className="w-full rounded-xl border border-dashed border-[#B44CFF]/35 bg-[#090923]/60 py-8 px-4 flex flex-col items-center justify-center text-center gap-2">
                  <ImageIcon className="w-7 h-7 text-[#D18BFF]" aria-hidden="true" />
                  <p className="text-xs font-medium text-white">Certificate Image Gallery Slot</p>
                  <p className="text-[11px] text-[#C9C5E8] max-w-xs">
                    Add <span className="font-mono text-[#D18BFF]">imageUrl</span> in{' '}
                    <span className="font-mono text-[#D18BFF]">src/config/portfolio.ts</span> to
                    display the verified certificate scan here.
                  </p>
                </div>
              )}

              <p className="text-xs sm:text-sm text-[#C9C5E8] leading-relaxed">
                {selectedCert.details}
              </p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
