import { ArrowRight, Award, ChevronRight, ExternalLink, FileText, Image as ImageIcon, X } from 'lucide-react';
import { useEffect, useMemo, useState } from 'react';
import { PORTFOLIO_DATA } from '../config/portfolio';
import { useLanguage } from '../context/LanguageContext';
import { usePortfolioCertificates } from '../hooks/usePortfolioCertificates';
import type { PortfolioCertificateRecord } from '../services/portfolioBackend';
import type { PortfolioCopy } from '../i18n/translations';
import { LeftSectionHeading } from './SketchAccents';

export type CertificateCategory = 'All' | 'Computer Education' | 'Skill Development' | 'Other';

export interface CertificateViewItem {
  id: string;
  title: string;
  issuer: string;
  summary: string;
  details: string;
  category: Exclude<CertificateCategory, 'All'>;
  issueDate?: string;
  credentialUrl?: string;
  imageUrl?: string;
}

interface CertificationsSectionProps {
  onViewAll?: () => void;
}

const VIEW_ALL_LABELS = {
  en: 'View All Certificates',
  bn: 'সব সার্টিফিকেট দেখুন',
  hi: 'सभी प्रमाणपत्र देखें',
} as const;

export function inferCertificateCategory(item: {
  id: string;
  title: string;
  issuer: string;
  summary?: string;
}): Exclude<CertificateCategory, 'All'> {
  const haystack = `${item.id} ${item.title} ${item.issuer} ${item.summary ?? ''}`.toLowerCase();
  if (
    /apll|computer|web|coding|code|programming|bca|software|react|javascript|python|html|css|database|sql|firebase|tech|developer/.test(
      haystack
    )
  ) {
    return 'Computer Education';
  }
  if (
    /smart value|skill|learning|communication|leadership|marketing|team|public speaking|workshop|training|seminar/.test(
      haystack
    )
  ) {
    return 'Skill Development';
  }
  return 'Other';
}

export function buildCombinedCertificates(
  t: PortfolioCopy,
  liveCertificates: PortfolioCertificateRecord[]
): CertificateViewItem[] {
  const staticCerts: CertificateViewItem[] = t.certifications.items
    .filter((cert) => !cert.isPlaceholder)
    .map((cert) => {
      const rawCert = PORTFOLIO_DATA.certifications.find((c) => c.id === cert.id);
      return {
        id: cert.id,
        title: cert.title,
        issuer: cert.issuer,
        summary: cert.summary,
        details: cert.details,
        category: inferCertificateCategory({
          id: cert.id,
          title: cert.title,
          issuer: cert.issuer,
          summary: cert.summary,
        }),
        imageUrl: rawCert?.imageUrl,
      };
    });

  if (liveCertificates.length === 0) return staticCerts;

  const liveById = new Map(liveCertificates.map((c) => [c.id, c]));
  const mergedStatic = staticCerts.map((item) => {
    const override = liveById.get(item.id);
    if (!override) return item;
    liveById.delete(item.id);
    const title = override.title || item.title;
    const issuer = override.issuer || item.issuer;
    const summary = override.summary || item.summary;
    return {
      ...item,
      title,
      issuer,
      summary,
      details: override.details || item.details,
      category: inferCertificateCategory({ id: item.id, title, issuer, summary }),
      issueDate: override.issueDate,
      credentialUrl: override.credentialUrl,
      imageUrl: override.imageUrl || item.imageUrl,
    };
  });

  const extraLive: CertificateViewItem[] = Array.from(liveById.values()).map((c) => ({
    id: c.id,
    title: c.title,
    issuer: c.issuer,
    summary: c.summary,
    details: c.details,
    category: inferCertificateCategory({
      id: c.id,
      title: c.title,
      issuer: c.issuer,
      summary: c.summary,
    }),
    issueDate: c.issueDate,
    credentialUrl: c.credentialUrl,
    imageUrl: c.imageUrl,
  }));

  return [...extraLive, ...mergedStatic];
}

export function CertificateDetailModal({
  certificate,
  onClose,
}: {
  certificate: CertificateViewItem | null;
  onClose: () => void;
}) {
  const { t } = useLanguage();

  useEffect(() => {
    if (!certificate) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [certificate, onClose]);

  if (!certificate) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="cert-modal-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
      className="fixed inset-0 z-50 bg-[var(--surface-overlay)] backdrop-blur-sm flex items-center justify-center p-4"
    >
      <div className="w-full max-w-lg rounded-xl bg-[#0D0A1A] border border-white/15 p-4 sm:p-5 flex flex-col gap-3">
        <div className="flex items-start justify-between gap-3 pb-2.5 border-b border-white/10">
          <div className="min-w-0">
            <p className="text-xs font-medium text-[#C084FC]">
              {certificate.issuer}
              {certificate.issueDate ? ` · ${certificate.issueDate}` : ''}
            </p>
            <h3
              id="cert-modal-title"
              className="font-display font-bold text-base sm:text-lg text-white mt-0.5 leading-snug"
            >
              {certificate.title}
            </h3>
          </div>
          <button
            type="button"
            aria-label={t.common.close}
            onClick={onClose}
            className="min-w-[36px] min-h-[36px] -mr-1.5 -mt-1.5 flex items-center justify-center rounded-lg text-white/70 hover:text-white hover:bg-white/[0.06] transition-colors cursor-pointer"
          >
            <X className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>

        {certificate.imageUrl ? (
          <img
            src={certificate.imageUrl}
            alt={certificate.title}
            referrerPolicy="no-referrer"
            className="w-full rounded-lg border border-white/10 object-contain max-h-72 bg-black/30"
          />
        ) : (
          <div className="w-full rounded-lg border border-dashed border-white/20 bg-white/[0.02] py-5 px-4 flex flex-col items-center justify-center text-center gap-1.5">
            <ImageIcon className="w-5 h-5 text-[#C084FC]" aria-hidden="true" />
            <p className="text-xs font-semibold text-white">
              {t.certifications.modalSlotTitle}
            </p>
            <p className="text-[11px] text-[var(--text-muted)] max-w-xs">
              {t.certifications.modalSlotHint}
            </p>
          </div>
        )}

        <p className="text-xs sm:text-[13px] text-[var(--text-muted)] leading-relaxed">
          {certificate.details}
        </p>

        {certificate.credentialUrl && (
          <a
            href={certificate.credentialUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="self-start inline-flex items-center gap-1.5 text-xs font-semibold text-[#C084FC] hover:text-white transition-colors"
          >
            <span>View Credential</span>
            <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
          </a>
        )}
      </div>
    </div>
  );
}

const MAX_FEATURED_CERTIFICATES = 3;

export function CertificationsSection({ onViewAll }: CertificationsSectionProps) {
  const { language, t } = useLanguage();
  const { liveCertificates } = usePortfolioCertificates();
  const [selectedCert, setSelectedCert] = useState<CertificateViewItem | null>(null);

  const featuredCerts = useMemo(
    () => buildCombinedCertificates(t, liveCertificates).slice(0, MAX_FEATURED_CERTIFICATES),
    [t, liveCertificates]
  );

  return (
    <section id="certifications" className="py-2 sm:py-3 px-4 sm:px-6 lg:px-8">
      <div className="max-w-5xl mx-auto flex flex-col gap-1.5 sm:gap-2">
        <LeftSectionHeading
          prefix={t.certifications.titlePrefix.trim()}
          accent={t.certifications.titleAccent}
        />

        <ul className="flex flex-col border-t border-white/10">
          {featuredCerts.map((cert) => (
            <li key={cert.id} className="border-b border-white/10">
              <button
                type="button"
                onClick={() => setSelectedCert(cert)}
                className="group w-full text-left py-2 sm:py-2.5 flex items-center justify-between gap-2.5 hover:bg-white/[0.025] active:opacity-75 transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-inset focus-visible:ring-[#A855F7]/70"
              >
                <div className="flex items-center gap-2.5 min-w-0">
                  <span className="shrink-0 text-amber-400" aria-hidden="true">
                    {cert.imageUrl ? (
                      <FileText className="w-4 h-4" />
                    ) : (
                      <Award className="w-4 h-4" />
                    )}
                  </span>

                  <div className="min-w-0 flex flex-col">
                    <h3 className="font-display font-bold text-[13.5px] sm:text-[15px] text-white leading-snug truncate">
                      {cert.title}
                    </h3>
                    <p className="text-[11px] sm:text-[12px] text-[var(--text-muted)] leading-snug truncate">
                      {cert.issuer}
                    </p>
                  </div>
                </div>

                <ChevronRight
                  className="w-4 h-4 text-white/40 group-hover:text-[#C084FC] transition-colors shrink-0"
                  aria-hidden="true"
                />
              </button>
            </li>
          ))}
        </ul>

        {onViewAll && (
          <div className="flex justify-end pt-0.5">
            <button
              type="button"
              onClick={onViewAll}
              className="inline-flex items-center gap-1 text-xs sm:text-[13px] font-semibold text-[#C084FC] hover:text-white active:opacity-75 transition-colors cursor-pointer py-1 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#A855F7] rounded"
            >
              <span>{VIEW_ALL_LABELS[language]}</span>
              <ArrowRight className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
            </button>
          </div>
        )}
      </div>

      <CertificateDetailModal
        certificate={selectedCert}
        onClose={() => setSelectedCert(null)}
      />
    </section>
  );
}
