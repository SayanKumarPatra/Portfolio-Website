import { ArrowRight, ChevronRight, Folder as FolderIcon } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { useCertificateLibrary } from '../hooks/useCertificateLibrary';
import { LazyAssetImage } from './LazyAssetImage';
import { LeftSectionHeading } from './SketchAccents';

interface CertificationsSectionProps {
  onOpenFolder: (folderId: string) => void;
  onViewAll: () => void;
}

const VIEW_ALL_LABELS = {
  en: 'View All Certificates',
  bn: 'সব সার্টিফিকেট দেখুন',
  hi: 'सभी प्रमाणपत्र देखें',
} as const;

function formatCertificateCount(count: number, lang: 'en' | 'bn' | 'hi'): string {
  if (lang === 'bn') return `${count} টি সার্টিফিকেট`;
  if (lang === 'hi') return `${count} प्रमाणपत्र`;
  return count === 1 ? '1 Certificate' : `${count} Certificates`;
}

export function CertificationsSection({
  onOpenFolder,
  onViewAll,
}: CertificationsSectionProps) {
  const { language, t } = useLanguage();
  const { featuredFolders } = useCertificateLibrary(t);

  return (
    <section id="certifications" className="py-2 sm:py-3 px-4 sm:px-6 lg:px-8">
      <div className="max-w-5xl mx-auto flex flex-col gap-1.5 sm:gap-2">
        <LeftSectionHeading
          prefix={t.certifications.titlePrefix.trim()}
          accent={t.certifications.titleAccent}
        />

        {featuredFolders.length > 0 && (
          <ul className="flex flex-col border-t border-white/10">
            {featuredFolders.map((folder) => (
              <li key={folder.id} className="border-b border-white/10">
                <button
                  type="button"
                  onClick={() => onOpenFolder(folder.id)}
                  className="group w-full text-left py-2 sm:py-2.5 flex items-center justify-between gap-2.5 hover:bg-white/[0.025] active:opacity-75 transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-inset focus-visible:ring-[#A855F7]/70"
                >
                  <div className="flex items-center gap-2.5 min-w-0">
                    <span
                      className="w-6 h-6 sm:w-7 sm:h-7 rounded-md flex items-center justify-center overflow-hidden shrink-0"
                      aria-hidden="true"
                    >
                      {folder.logoAssetId ? (
                        <LazyAssetImage
                          assetId={folder.logoAssetId}
                          alt={folder.name}
                          className="w-full h-full object-contain"
                          loadingFallback={<FolderIcon className="w-4 h-4 text-amber-400" />}
                          emptyFallback={<FolderIcon className="w-4 h-4 text-amber-400" />}
                        />
                      ) : (
                        <FolderIcon className="w-4 h-4 text-amber-400" />
                      )}
                    </span>

                    <div className="min-w-0 flex flex-col">
                      <h3 className="font-display font-bold text-[13.5px] sm:text-[15px] text-white leading-snug truncate">
                        {folder.name}
                      </h3>
                      <p className="text-[11px] sm:text-[12px] text-[var(--text-muted)] leading-snug truncate">
                        {formatCertificateCount(folder.publishedCount, language)}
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
        )}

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
      </div>
    </section>
  );
}
