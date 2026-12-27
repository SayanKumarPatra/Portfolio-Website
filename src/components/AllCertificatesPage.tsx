import { ArrowLeft, Award, ChevronRight, FileText, Search, X } from 'lucide-react';
import { useEffect, useMemo, useState } from 'react';
import { useLanguage } from '../context/LanguageContext';
import { usePortfolioCertificates } from '../hooks/usePortfolioCertificates';
import {
  buildCombinedCertificates,
  CertificateDetailModal,
  type CertificateCategory,
  type CertificateViewItem,
} from './CertificationsSection';

interface AllCertificatesPageProps {
  onBack: () => void;
}

const BACK_LABELS = {
  en: 'Back to Portfolio',
  bn: 'পোর্টফোলিওতে ফিরুন',
  hi: 'पोर्टफोलियो पर वापस जाएं',
} as const;

const PAGE_COPY = {
  en: {
    prefix: 'All',
    accent: 'Certificates',
    subtitle: 'Verified training, courses, and learning milestones.',
    searchPlaceholder: 'Search certificates…',
    noResults: 'No matching certificates found.',
    clearFilters: 'Clear search',
    allLabel: 'All',
    countSingular: 'Certificate',
    countPlural: 'Certificates',
  },
  bn: {
    prefix: 'সব',
    accent: 'সার্টিফিকেট',
    subtitle: 'আমার সমস্ত প্রশিক্ষণ, কোর্স এবং অর্জিত সার্টিফিকেট এক জায়গায়।',
    searchPlaceholder: 'সার্টিফিকেট খুঁজুন…',
    noResults: 'কোনো সার্টিফিকেট পাওয়া যায়নি।',
    clearFilters: 'ফিল্টার রিসেট করুন',
    allLabel: 'সব',
    countSingular: 'টি সার্টিফিকেট',
    countPlural: 'টি সার্টিফিকেট',
  },
  hi: {
    prefix: 'सभी',
    accent: 'प्रमाणपत्र',
    subtitle: 'मेरे सभी प्रशिक्षण, कोर्स और अर्जित प्रमाणपत्र एक जगह।',
    searchPlaceholder: 'प्रमाणपत्र खोजें…',
    noResults: 'कोई मिलता-जुलता प्रमाणपत्र नहीं मिला।',
    clearFilters: 'खोज साफ़ करें',
    allLabel: 'सभी',
    countSingular: 'प्रमाणपत्र',
    countPlural: 'प्रमाणपत्र',
  },
} as const;

const CATEGORY_ORDER: CertificateCategory[] = [
  'All',
  'Computer Education',
  'Skill Development',
  'Other',
];

const CATEGORY_LABELS: Record<'en' | 'bn' | 'hi', Record<CertificateCategory, string>> = {
  en: {
    All: 'All',
    'Computer Education': 'Computer Education',
    'Skill Development': 'Skill Development',
    Other: 'Other',
  },
  bn: {
    All: 'সব',
    'Computer Education': 'কম্পিউটার শিক্ষা',
    'Skill Development': 'স্কিল ডেভেলপমেন্ট',
    Other: 'অন্যান্য',
  },
  hi: {
    All: 'सभी',
    'Computer Education': 'कंप्यूटर शिक्षा',
    'Skill Development': 'कौशल विकास',
    Other: 'अन्य',
  },
};

export function AllCertificatesPage({ onBack }: AllCertificatesPageProps) {
  const { language, t } = useLanguage();
  const copy = PAGE_COPY[language];
  const { liveCertificates } = usePortfolioCertificates();
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<CertificateCategory>('All');
  const [selectedCert, setSelectedCert] = useState<CertificateViewItem | null>(null);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, []);

  const allCertificates = useMemo(
    () => buildCombinedCertificates(t, liveCertificates),
    [t, liveCertificates]
  );

  const availableCategories = useMemo(() => {
    const present = new Set(allCertificates.map((c) => c.category));
    return CATEGORY_ORDER.filter((cat) => cat === 'All' || present.has(cat));
  }, [allCertificates]);

  const filteredCertificates = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return allCertificates.filter((cert) => {
      if (selectedCategory !== 'All' && cert.category !== selectedCategory) return false;
      if (!q) return true;
      const haystack = `${cert.title} ${cert.issuer} ${cert.summary} ${cert.details} ${cert.category}`.toLowerCase();
      return haystack.includes(q);
    });
  }, [allCertificates, searchQuery, selectedCategory]);

  const countText =
    filteredCertificates.length === 1 ? copy.countSingular : copy.countPlural;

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
            {filteredCertificates.length} {countText}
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

        {/* Category Filter Tabs (derived from existing certificates) */}
        {availableCategories.length > 2 && (
          <div
            role="tablist"
            aria-label="Filter certificates by category"
            className="flex flex-nowrap items-center gap-1.5 sm:gap-2 overflow-x-auto no-scrollbar"
          >
            {availableCategories.map((category) => {
              const active = selectedCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setSelectedCategory(category)}
                  className={`px-2.5 sm:px-3 py-1 rounded-md text-[11.5px] sm:text-xs font-medium whitespace-nowrap transition-colors cursor-pointer ${
                    active
                      ? 'bg-[#A855F7]/20 text-[#C084FC] border border-[#A855F7]/40'
                      : 'text-[var(--text-muted)] border border-white/10 hover:text-white hover:border-white/20'
                  }`}
                >
                  {CATEGORY_LABELS[language][category]}
                </button>
              );
            })}
          </div>
        )}

        {/* Compact Certificate List */}
        {filteredCertificates.length === 0 ? (
          <div className="py-6 border-y border-white/10 flex flex-col items-start gap-2">
            <p className="text-xs sm:text-sm text-[var(--text-muted)]">{copy.noResults}</p>
            <button
              type="button"
              onClick={() => {
                setSearchQuery('');
                setSelectedCategory('All');
              }}
              className="text-xs font-semibold text-[#C084FC] hover:text-white cursor-pointer"
            >
              {copy.clearFilters}
            </button>
          </div>
        ) : (
          <ul className="flex flex-col border-t border-white/10">
            {filteredCertificates.map((cert) => (
              <li key={cert.id} className="border-b border-white/10">
                <button
                  type="button"
                  onClick={() => setSelectedCert(cert)}
                  className="group w-full text-left py-2.5 sm:py-3 flex items-center justify-between gap-3 hover:bg-white/[0.025] active:opacity-75 transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-inset focus-visible:ring-[#A855F7]/70"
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
                      <h2 className="font-display font-bold text-[13.5px] sm:text-[15px] text-white leading-snug">
                        {cert.title}
                      </h2>
                      <p className="text-[11px] sm:text-[12px] text-[var(--text-muted)] leading-snug truncate">
                        {cert.issuer}
                        {cert.issueDate ? ` · ${cert.issueDate}` : ''}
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

      <CertificateDetailModal
        certificate={selectedCert}
        onClose={() => setSelectedCert(null)}
      />
    </div>
  );
}
