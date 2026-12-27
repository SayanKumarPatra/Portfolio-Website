import { ArrowLeft, ChevronRight, Folder as FolderIcon, Search, X } from 'lucide-react';
import { useEffect, useMemo, useState } from 'react';
import { useLanguage } from '../context/LanguageContext';
import { useCertificateLibrary } from '../hooks/useCertificateLibrary';
import { LazyAssetImage } from './LazyAssetImage';

interface AllCertificatesPageProps {
  onOpenFolder: (folderId: string) => void;
  onBack: () => void;
}

type FolderFilterMode = 'all' | 'featured';

const BACK_LABELS = {
  en: 'Back to Portfolio',
  bn: 'পোর্টফোলিওতে ফিরুন',
  hi: 'पोर्टफोलियो पर वापस जाएं',
} as const;

const PAGE_COPY = {
  en: {
    prefix: 'All',
    accent: 'Certificates',
    subtitle: 'Browse organization folders to inspect certificates and documents.',
    searchPlaceholder: 'Search organizations, certificates, or credential ID…',
    noResults: 'No matching certificate folders found.',
    clearFilters: 'Clear search',
    countSingular: 'Folder',
    countPlural: 'Folders',
    filterAll: 'All',
    filterFeatured: 'Featured',
  },
  bn: {
    prefix: 'সব',
    accent: 'সার্টিফিকেট',
    subtitle: 'সার্টিফিকেট ও ডকুমেন্ট দেখতে যেকোনো প্রতিষ্ঠানের ফোল্ডার খুলুন।',
    searchPlaceholder: 'প্রতিষ্ঠান, সার্টিফিকেট বা ক্রেডেনশিয়াল আইডি খুঁজুন…',
    noResults: 'কোনো সার্টিফিকেট ফোল্ডার পাওয়া যায়নি।',
    clearFilters: 'ফিল্টার রিসেট করুন',
    countSingular: 'টি ফোল্ডার',
    countPlural: 'টি ফোল্ডার',
    filterAll: 'সব',
    filterFeatured: 'ফিচার্ড',
  },
  hi: {
    prefix: 'सभी',
    accent: 'प्रमाणपत्र',
    subtitle: 'प्रमाणपत्र और दस्तावेज़ देखने के लिए किसी भी संस्थान का फ़ोल्डर खोलें।',
    searchPlaceholder: 'संस्थान, प्रमाणपत्र या क्रेडेंशियल आईडी खोजें…',
    noResults: 'कोई मिलता-जुलता फ़ोल्डर नहीं मिला।',
    clearFilters: 'खोज साफ़ करें',
    countSingular: 'फ़ोल्डर',
    countPlural: 'फ़ोल्डर',
    filterAll: 'सभी',
    filterFeatured: 'फ़ीचर्ड',
  },
} as const;

function formatCertificateCount(count: number, lang: 'en' | 'bn' | 'hi'): string {
  if (lang === 'bn') return `${count} টি সার্টিফিকেট`;
  if (lang === 'hi') return `${count} प्रमाणपत्र`;
  return count === 1 ? '1 Certificate' : `${count} Certificates`;
}

export function AllCertificatesPage({ onOpenFolder, onBack }: AllCertificatesPageProps) {
  const { language, t } = useLanguage();
  const copy = PAGE_COPY[language];
  const { folders, loading } = useCertificateLibrary(t);
  const [searchQuery, setSearchQuery] = useState('');
  const [filterMode, setFilterMode] = useState<FolderFilterMode>('all');

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, []);

  const hasFeaturedSubset = useMemo(
    () => folders.some((f) => f.featured) && folders.some((f) => !f.featured),
    [folders]
  );

  const filteredFolders = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return folders.filter((folder) => {
      if (filterMode === 'featured' && !folder.featured) return false;
      if (!q) return true;
      const certText = folder.certificates
        .map((c) => `${c.title} ${c.issuer} ${c.description} ${c.credentialId ?? ''}`)
        .join(' ');
      const haystack = `${folder.name} ${folder.subtitle ?? ''} ${certText}`.toLowerCase();
      return haystack.includes(q);
    });
  }, [folders, searchQuery, filterMode]);

  const countText = filteredFolders.length === 1 ? copy.countSingular : copy.countPlural;

  return (
    <div className="portfolio-canvas min-h-screen flex flex-col">
      <header className="sticky top-0 z-40 bg-[var(--surface-header-scrolled)] backdrop-blur-xl border-b border-[var(--border-subtle)]">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 h-13 sm:h-14 flex items-center justify-between gap-3">
          <button
            type="button"
            onClick={onBack}
            className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-semibold text-white/90 hover:text-[#C084FC] active:opacity-75 transition-colors cursor-pointer py-1.5 px-2 -ml-2 rounded-lg focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#A855F7]"
          >
            <ArrowLeft className="w-4 h-4 shrink-0" aria-hidden="true" />
            <span>{BACK_LABELS[language]}</span>
          </button>

          <span className="text-xs sm:text-[13px] font-medium text-[var(--text-muted)] tabular-nums">
            {filteredFolders.length} {countText}
          </span>
        </div>
      </header>

      <main className="flex-1 max-w-5xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-4 sm:py-6 flex flex-col gap-3.5">
        <div className="flex flex-col gap-1">
          <h1 className="font-display font-bold text-xl sm:text-2xl lg:text-3xl text-white leading-tight">
            {copy.prefix} <span className="text-purple-accent">{copy.accent}</span>
          </h1>
          <p className="text-xs sm:text-[13px] text-[var(--text-muted)]">
            {copy.subtitle}
          </p>
        </div>

        {/* Compact Search Bar */}
        <div className="relative flex items-center">
          <Search
            className="w-4 h-4 text-[var(--text-muted)] absolute left-3 pointer-events-none"
            aria-hidden="true"
          />
          <input
            type="search"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder={copy.searchPlaceholder}
            aria-label={copy.searchPlaceholder}
            className="w-full h-9 sm:h-10 pl-9 pr-9 rounded-lg bg-white/[0.04] border border-white/12 text-xs sm:text-sm text-white placeholder:text-[var(--text-muted)]/75 focus:outline-none focus:border-[#A855F7]"
          />
          {searchQuery && (
            <button
              type="button"
              onClick={() => setSearchQuery('')}
              aria-label={copy.clearFilters}
              className="absolute right-2 p-1 text-white/60 hover:text-white cursor-pointer"
            >
              <X className="w-3.5 h-3.5" aria-hidden="true" />
            </button>
          )}
        </div>

        {/* Dynamic Filter Tabs */}
        {hasFeaturedSubset && (
          <div
            role="tablist"
            aria-label="Filter certificate folders"
            className="flex items-center gap-2"
          >
            {(
              [
                { key: 'all', label: copy.filterAll },
                { key: 'featured', label: copy.filterFeatured },
              ] as const
            ).map((tab) => {
              const active = filterMode === tab.key;
              return (
                <button
                  key={tab.key}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setFilterMode(tab.key)}
                  className={`px-3 py-1 rounded-md text-xs font-medium transition-colors cursor-pointer ${
                    active
                      ? 'bg-[#A855F7]/20 text-[#C084FC] border border-[#A855F7]/40'
                      : 'text-[var(--text-muted)] border border-white/10 hover:text-white hover:border-white/20'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        )}

        {/* Dynamic Folder List */}
        {loading && folders.length === 0 ? (
          <div className="py-6 border-t border-white/10 text-xs sm:text-sm text-[var(--text-muted)]">
            Loading…
          </div>
        ) : filteredFolders.length === 0 ? (
          <div className="py-6 border-y border-white/10 flex flex-col items-start gap-2">
            <p className="text-xs sm:text-sm text-[var(--text-muted)]">{copy.noResults}</p>
            {(searchQuery || filterMode !== 'all') && (
              <button
                type="button"
                onClick={() => {
                  setSearchQuery('');
                  setFilterMode('all');
                }}
                className="text-xs font-semibold text-[#C084FC] hover:text-white cursor-pointer"
              >
                {copy.clearFilters}
              </button>
            )}
          </div>
        ) : (
          <ul className="flex flex-col border-t border-white/10">
            {filteredFolders.map((folder) => (
              <li key={folder.id} className="border-b border-white/10">
                <button
                  type="button"
                  onClick={() => onOpenFolder(folder.id)}
                  className="group w-full text-left py-2.5 sm:py-3 flex items-center justify-between gap-3 hover:bg-white/[0.025] active:opacity-75 transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-inset focus-visible:ring-[#A855F7]/70"
                >
                  <div className="flex items-center gap-2.5 min-w-0">
                    <span
                      className="w-7 h-7 sm:w-8 sm:h-8 rounded-md flex items-center justify-center overflow-hidden shrink-0"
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
                      <h2 className="font-display font-bold text-[13.5px] sm:text-[15px] text-white leading-snug truncate">
                        {folder.name}
                      </h2>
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
      </main>
    </div>
  );
}
