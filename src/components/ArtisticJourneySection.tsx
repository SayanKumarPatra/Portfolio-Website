import {
  Award,
  Brush,
  ChevronLeft,
  ChevronRight,
  Expand,
  Image as ImageIcon,
  Palette,
  PenTool,
  Trophy,
  X,
} from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { useEffect, useMemo, useState } from 'react';
import { PORTFOLIO_DATA, type ArtworkMedium } from '../config/portfolio';
import { useLanguage } from '../context/LanguageContext';

type GalleryTab = 'artworks' | 'competitions' | 'certificates';

interface LightboxEntry {
  id: string;
  kind: string;
  title: string;
  subtitle: string;
  meta: string;
  description: string;
  imageUrl?: string;
}

const ARTWORK_FILTERS: ArtworkMedium[] = [
  'All',
  'Pencil Sketch',
  'Painting',
  'Portrait & Illustration',
];

export function ArtisticJourneySection() {
  const { t } = useLanguage();
  const [activeTab, setActiveTab] = useState<GalleryTab>('artworks');
  const [mediumFilter, setMediumFilter] = useState<ArtworkMedium>('All');
  const [lightboxState, setLightboxState] = useState<{
    items: LightboxEntry[];
    index: number;
  } | null>(null);

  const journeyCopy = t.artisticJourney;
  const rawJourney = PORTFOLIO_DATA.artisticJourney;

  const mergedArtworks = useMemo(
    () =>
      journeyCopy.artworks.map((item, idx) => ({
        ...item,
        imageUrl: rawJourney.artworks[idx]?.imageUrl,
      })),
    [journeyCopy.artworks, rawJourney.artworks]
  );

  const mergedCompetitions = useMemo(
    () =>
      journeyCopy.competitions.map((item, idx) => ({
        ...item,
        imageUrl: rawJourney.competitions[idx]?.imageUrl,
      })),
    [journeyCopy.competitions, rawJourney.competitions]
  );

  const mergedCertificates = useMemo(
    () =>
      journeyCopy.certificates.map((item, idx) => ({
        ...item,
        imageUrl: rawJourney.certificates[idx]?.imageUrl,
      })),
    [journeyCopy.certificates, rawJourney.certificates]
  );

  const filteredArtworks = useMemo(() => {
    if (mediumFilter === 'All') return mergedArtworks;
    return mergedArtworks.filter((art) => art.medium === mediumFilter);
  }, [mergedArtworks, mediumFilter]);

  const openLightbox = (items: LightboxEntry[], index: number) => {
    setLightboxState({ items, index });
  };

  useEffect(() => {
    if (!lightboxState) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setLightboxState(null);
      } else if (event.key === 'ArrowRight') {
        setLightboxState((prev) =>
          prev ? { ...prev, index: (prev.index + 1) % prev.items.length } : null
        );
      } else if (event.key === 'ArrowLeft') {
        setLightboxState((prev) =>
          prev
            ? {
                ...prev,
                index: (prev.index - 1 + prev.items.length) % prev.items.length,
              }
            : null
        );
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [lightboxState]);

  const currentLightboxItem = lightboxState ? lightboxState.items[lightboxState.index] : null;

  const artworkEntries: LightboxEntry[] = filteredArtworks.map((item) => ({
    id: item.id,
    kind: journeyCopy.kindLabels.artwork,
    title: item.title,
    subtitle: journeyCopy.mediumLabels[item.medium],
    meta: item.year,
    description: item.description,
    imageUrl: item.imageUrl,
  }));

  const competitionEntries: LightboxEntry[] = mergedCompetitions.map((item) => ({
    id: item.id,
    kind: journeyCopy.kindLabels.competition,
    title: item.eventTitle,
    subtitle: item.organizer,
    meta: `${item.recognition} · ${item.year}`,
    description: item.summary,
    imageUrl: item.imageUrl,
  }));

  const certificateEntries: LightboxEntry[] = mergedCertificates.map((item) => ({
    id: item.id,
    kind: journeyCopy.kindLabels.certificate,
    title: item.title,
    subtitle: item.issuer,
    meta: item.year,
    description: item.details,
    imageUrl: item.imageUrl,
  }));

  return (
    <section id="drawing" className="py-7 sm:py-10 lg:py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto flex flex-col gap-5 sm:gap-7">
        {/* Centered Header */}
        <div className="flex flex-col items-center text-center gap-1.5">
          <div className="flex items-center justify-center gap-3.5 sm:gap-5">
            <span
              aria-hidden="true"
              className="w-8 sm:w-16 h-[1px] bg-gradient-to-r from-transparent to-[var(--accent-primary)]/60"
            />
            <h2 className="font-display font-bold text-2xl sm:text-3xl lg:text-4xl text-[var(--text-main)] text-balance">
              {journeyCopy.titlePrefix}{' '}
              <span className="text-purple-accent">{journeyCopy.titleAccent}</span>
            </h2>
            <span
              aria-hidden="true"
              className="w-8 sm:w-16 h-[1px] bg-gradient-to-l from-transparent to-[var(--accent-primary)]/60"
            />
          </div>
          <p className="text-xs sm:text-sm text-[var(--text-muted)] max-w-2xl">
            {journeyCopy.subtitle}
          </p>
        </div>

        {/* Narrative Intro & 3 Creative Pillars */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-40px' }}
          transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
          className="glass-card rounded-2xl p-4 sm:p-6 flex flex-col gap-4 sm:gap-5"
        >
          <p className="text-sm sm:text-base text-[var(--text-muted)] leading-relaxed max-w-3xl">
            {journeyCopy.intro}
          </p>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-3 sm:gap-4">
            {journeyCopy.highlights.map((item, idx) => (
              <div
                key={item.title}
                className="surface-subtle rounded-xl p-3.5 flex items-start gap-3"
              >
                <div className="w-9 h-9 rounded-lg bg-[var(--accent-soft-bg)] border border-[var(--accent-soft-border)] flex items-center justify-center shrink-0">
                  {idx === 0 ? (
                    <PenTool className="w-4 h-4 text-[var(--accent-text)]" aria-hidden="true" />
                  ) : idx === 1 ? (
                    <Palette className="w-4 h-4 text-[var(--accent-text)]" aria-hidden="true" />
                  ) : (
                    <Trophy
                      className="w-4 h-4 text-amber-600 dark:text-amber-300"
                      aria-hidden="true"
                    />
                  )}
                </div>
                <div className="min-w-0">
                  <h3 className="font-display font-semibold text-sm sm:text-base text-[var(--text-main)]">
                    {item.title}
                  </h3>
                  <p className="text-xs text-[var(--text-muted)] leading-relaxed mt-0.5">
                    {item.detail}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Gallery Switcher Tabs & Medium Sub-Filters */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div
            role="tablist"
            aria-label="Drawing and artistic showcase categories"
            className="inline-flex items-center p-1 rounded-2xl surface-subtle overflow-x-auto no-scrollbar max-w-full gap-1"
          >
            <button
              type="button"
              role="tab"
              aria-selected={activeTab === 'artworks'}
              onClick={() => setActiveTab('artworks')}
              className={`min-h-[38px] inline-flex items-center gap-2 px-3.5 py-1.5 rounded-xl text-xs sm:text-sm font-semibold whitespace-nowrap shrink-0 cursor-pointer transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-text)] ${
                activeTab === 'artworks'
                  ? 'bg-[var(--accent-primary)] text-white shadow-xs'
                  : 'text-[var(--text-muted)] hover:text-[var(--text-main)]'
              }`}
            >
              <Brush className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>{journeyCopy.tabs.artworks}</span>
            </button>

            <button
              type="button"
              role="tab"
              aria-selected={activeTab === 'competitions'}
              onClick={() => setActiveTab('competitions')}
              className={`min-h-[38px] inline-flex items-center gap-2 px-3.5 py-1.5 rounded-xl text-xs sm:text-sm font-semibold whitespace-nowrap shrink-0 cursor-pointer transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-text)] ${
                activeTab === 'competitions'
                  ? 'bg-[var(--accent-primary)] text-white shadow-xs'
                  : 'text-[var(--text-muted)] hover:text-[var(--text-main)]'
              }`}
            >
              <Trophy className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>{journeyCopy.tabs.competitions}</span>
            </button>

            <button
              type="button"
              role="tab"
              aria-selected={activeTab === 'certificates'}
              onClick={() => setActiveTab('certificates')}
              className={`min-h-[38px] inline-flex items-center gap-2 px-3.5 py-1.5 rounded-xl text-xs sm:text-sm font-semibold whitespace-nowrap shrink-0 cursor-pointer transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-text)] ${
                activeTab === 'certificates'
                  ? 'bg-[var(--accent-primary)] text-white shadow-xs'
                  : 'text-[var(--text-muted)] hover:text-[var(--text-main)]'
              }`}
            >
              <Award className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>{journeyCopy.tabs.certificates}</span>
            </button>
          </div>

          {activeTab === 'artworks' && (
            <div
              role="group"
              aria-label="Filter artworks by medium"
              className="flex items-center gap-1.5 overflow-x-auto no-scrollbar"
            >
              {ARTWORK_FILTERS.map((medium) => {
                const selected = mediumFilter === medium;
                return (
                  <button
                    key={medium}
                    type="button"
                    aria-pressed={selected}
                    onClick={() => setMediumFilter(medium)}
                    className={`min-h-[34px] px-3 py-1 rounded-xl text-xs font-medium whitespace-nowrap shrink-0 cursor-pointer transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-text)] ${
                      selected
                        ? 'bg-[var(--accent-soft-bg)] border border-[var(--border-strong)] text-[var(--accent-text)] font-semibold'
                        : 'surface-subtle text-[var(--text-muted)] hover:text-[var(--text-main)]'
                    }`}
                  >
                    {journeyCopy.mediumLabels[medium]}
                  </button>
                );
              })}
            </div>
          )}
        </div>

        {/* TAB 1: ARTWORK GALLERY */}
        {activeTab === 'artworks' && (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3.5 sm:gap-4 lg:gap-5">
            {filteredArtworks.map((art, idx) => (
              <motion.button
                key={art.id}
                type="button"
                onClick={() => openLightbox(artworkEntries, idx)}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.22, delay: idx * 0.04 }}
                className="glass-card-interactive group w-full text-left rounded-2xl overflow-hidden flex flex-col cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-text)]"
              >
                <div className="relative w-full aspect-[16/10] sm:aspect-[4/3] bg-[var(--surface-subtle-bg)] border-b border-[var(--border-subtle)] overflow-hidden flex items-center justify-center">
                  {art.imageUrl ? (
                    <img
                      src={art.imageUrl}
                      alt={art.title}
                      loading="lazy"
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-300"
                    />
                  ) : (
                    <div className="p-5 flex flex-col items-center justify-center text-center gap-2">
                      <div className="w-11 h-11 rounded-xl bg-[var(--accent-soft-bg)] border border-[var(--accent-soft-border)] flex items-center justify-center">
                        <Palette className="w-5 h-5 text-[var(--accent-text)]" aria-hidden="true" />
                      </div>
                      <span className="text-xs font-medium text-[var(--accent-text)]">
                        {journeyCopy.artworkFramePrefix} · {journeyCopy.mediumLabels[art.medium]}
                      </span>
                      <span className="text-[11px] text-[var(--text-subtle)] max-w-[200px]">
                        {journeyCopy.cardClickArtworkHint}
                      </span>
                    </div>
                  )}

                  <span
                    aria-hidden="true"
                    className="absolute top-3 right-3 w-8 h-8 rounded-lg bg-[var(--surface-elevated-bg)]/90 border border-[var(--border-subtle)] flex items-center justify-center text-[var(--accent-text)]"
                  >
                    <Expand className="w-4 h-4" />
                  </span>
                </div>

                <div className="p-4 flex flex-col gap-1.5">
                  <div className="flex items-center justify-between gap-2 text-[11px] font-medium text-[var(--accent-text)]">
                    <span>{journeyCopy.mediumLabels[art.medium]}</span>
                    <span className="text-[var(--text-subtle)]">{art.year}</span>
                  </div>
                  <h3 className="font-display font-bold text-base text-[var(--text-main)] leading-snug">
                    {art.title}
                  </h3>
                  <p className="text-xs text-[var(--text-muted)] leading-relaxed line-clamp-2">
                    {art.description}
                  </p>
                </div>
              </motion.button>
            ))}
          </div>
        )}

        {/* TAB 2: COMPETITIONS & AWARDS */}
        {activeTab === 'competitions' && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5 sm:gap-4 lg:gap-5">
            {mergedCompetitions.map((comp, idx) => (
              <motion.button
                key={comp.id}
                type="button"
                onClick={() => openLightbox(competitionEntries, idx)}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.22, delay: idx * 0.05 }}
                className="glass-card-interactive group w-full text-left rounded-2xl p-4 sm:p-5 flex flex-col gap-3.5 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-text)]"
              >
                <div className="flex items-start justify-between gap-3">
                  <div className="flex items-start gap-3.5 min-w-0">
                    <div className="w-11 h-11 rounded-xl bg-amber-500/12 border border-amber-500/30 flex items-center justify-center shrink-0">
                      <Trophy
                        className="w-5 h-5 text-amber-600 dark:text-amber-300"
                        aria-hidden="true"
                      />
                    </div>
                    <div className="min-w-0">
                      <h3 className="font-display font-bold text-base sm:text-lg text-[var(--text-main)] leading-snug">
                        {comp.eventTitle}
                      </h3>
                      <p className="text-xs text-[var(--accent-text)] mt-0.5">
                        {comp.organizer} · {comp.year}
                      </p>
                    </div>
                  </div>
                  <Expand
                    className="w-4 h-4 text-[var(--text-muted)] group-hover:text-[var(--accent-text)] shrink-0 mt-1 transition-colors"
                    aria-hidden="true"
                  />
                </div>

                {comp.imageUrl && (
                  <img
                    src={comp.imageUrl}
                    alt={comp.eventTitle}
                    loading="lazy"
                    referrerPolicy="no-referrer"
                    className="w-full aspect-[16/9] rounded-xl object-cover border border-[var(--border-subtle)]"
                  />
                )}

                <p className="text-xs font-semibold text-amber-700 dark:text-amber-200">
                  {comp.recognition}
                </p>
                <p className="text-xs sm:text-sm text-[var(--text-muted)] leading-relaxed">
                  {comp.summary}
                </p>
              </motion.button>
            ))}
          </div>
        )}

        {/* TAB 3: DRAWING CERTIFICATES GALLERY */}
        {activeTab === 'certificates' && (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3.5 sm:gap-4 lg:gap-5">
            {mergedCertificates.map((cert, idx) => (
              <motion.button
                key={cert.id}
                type="button"
                onClick={() => openLightbox(certificateEntries, idx)}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.22, delay: idx * 0.04 }}
                className="glass-card-interactive group w-full text-left rounded-2xl overflow-hidden flex flex-col cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-text)]"
              >
                <div className="relative w-full aspect-[16/10] sm:aspect-[4/3] bg-[var(--surface-subtle-bg)] border-b border-[var(--border-subtle)] overflow-hidden flex items-center justify-center">
                  {cert.imageUrl ? (
                    <img
                      src={cert.imageUrl}
                      alt={cert.title}
                      loading="lazy"
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-300"
                    />
                  ) : (
                    <div className="p-5 flex flex-col items-center justify-center text-center gap-2">
                      <div className="w-11 h-11 rounded-xl bg-amber-500/12 border border-amber-500/30 flex items-center justify-center">
                        <Award
                          className="w-5 h-5 text-amber-600 dark:text-amber-300"
                          aria-hidden="true"
                        />
                      </div>
                      <span className="text-xs font-medium text-[var(--accent-text)]">
                        {journeyCopy.certPhotoLabel}
                      </span>
                      <span className="text-[11px] text-[var(--text-subtle)]">
                        {journeyCopy.cardClickCertHint}
                      </span>
                    </div>
                  )}

                  <span
                    aria-hidden="true"
                    className="absolute top-3 right-3 w-8 h-8 rounded-lg bg-[var(--surface-elevated-bg)]/90 border border-[var(--border-subtle)] flex items-center justify-center text-[var(--accent-text)]"
                  >
                    <Expand className="w-4 h-4" />
                  </span>
                </div>

                <div className="p-4 flex flex-col gap-1.5">
                  <div className="flex items-center justify-between gap-2 text-[11px] font-medium text-[var(--accent-text)]">
                    <span className="truncate">{cert.issuer}</span>
                    <span className="text-[var(--text-subtle)] shrink-0">{cert.year}</span>
                  </div>
                  <h3 className="font-display font-bold text-base text-[var(--text-main)] leading-snug">
                    {cert.title}
                  </h3>
                  <p className="text-xs text-[var(--text-muted)] leading-relaxed line-clamp-2">
                    {cert.details}
                  </p>
                </div>
              </motion.button>
            ))}
          </div>
        )}
      </div>

      {/* Fullscreen Interactive Gallery Lightbox Modal */}
      <AnimatePresence>
        {lightboxState && currentLightboxItem && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-labelledby="art-lightbox-title"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.16 }}
            onClick={(e) => {
              if (e.target === e.currentTarget) setLightboxState(null);
            }}
            className="fixed inset-0 z-50 bg-[var(--surface-overlay)] backdrop-blur-md flex items-center justify-center p-4"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: 8 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 8 }}
              transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
              className="glass-card w-full max-w-2xl rounded-2xl p-5 sm:p-6 flex flex-col gap-4 max-h-[90vh] overflow-y-auto"
            >
              <div className="flex items-start justify-between gap-3 pb-3 border-b border-[var(--border-subtle)]">
                <div>
                  <p className="text-xs font-medium text-[var(--accent-text)]">
                    {currentLightboxItem.kind} · {currentLightboxItem.subtitle}
                  </p>
                  <h3
                    id="art-lightbox-title"
                    className="font-display font-bold text-lg sm:text-xl text-[var(--text-main)] mt-0.5"
                  >
                    {currentLightboxItem.title}
                  </h3>
                </div>
                <button
                  type="button"
                  aria-label={t.common.close}
                  onClick={() => setLightboxState(null)}
                  className="btn-icon"
                >
                  <X className="w-4 h-4" aria-hidden="true" />
                </button>
              </div>

              {currentLightboxItem.imageUrl ? (
                <div className="rounded-xl bg-[var(--surface-subtle-bg)] border border-[var(--border-subtle)] overflow-hidden flex items-center justify-center">
                  <img
                    src={currentLightboxItem.imageUrl}
                    alt={currentLightboxItem.title}
                    referrerPolicy="no-referrer"
                    className="w-full max-h-[55vh] object-contain"
                  />
                </div>
              ) : (
                <div className="rounded-xl border border-dashed border-[var(--border-strong)] bg-[var(--surface-subtle-bg)] py-10 px-6 flex flex-col items-center justify-center text-center gap-2.5">
                  <ImageIcon className="w-8 h-8 text-[var(--accent-text)]" aria-hidden="true" />
                  <p className="text-sm font-semibold text-[var(--text-main)]">
                    {journeyCopy.lightboxReadyTitle}
                  </p>
                  <p className="text-xs text-[var(--text-muted)] max-w-md leading-relaxed">
                    {journeyCopy.lightboxReadyDesc}
                  </p>
                </div>
              )}

              <div className="flex flex-col gap-1.5">
                <p className="text-xs font-medium text-[var(--accent-text)]">
                  {currentLightboxItem.meta}
                </p>
                <p className="text-xs sm:text-sm text-[var(--text-muted)] leading-relaxed">
                  {currentLightboxItem.description}
                </p>
              </div>

              {lightboxState.items.length > 1 && (
                <div className="flex items-center justify-between gap-3 pt-3 border-t border-[var(--border-subtle)]">
                  <button
                    type="button"
                    onClick={() =>
                      setLightboxState((prev) =>
                        prev
                          ? {
                              ...prev,
                              index: (prev.index - 1 + prev.items.length) % prev.items.length,
                            }
                          : null
                      )
                    }
                    className="btn-outline text-xs min-h-[38px] px-3.5"
                  >
                    <ChevronLeft className="w-4 h-4 text-[var(--accent-text)]" aria-hidden="true" />
                    <span>{t.common.previous}</span>
                  </button>

                  <span className="text-xs font-mono text-[var(--text-muted)] tabular-nums">
                    {lightboxState.index + 1} / {lightboxState.items.length}
                  </span>

                  <button
                    type="button"
                    onClick={() =>
                      setLightboxState((prev) =>
                        prev ? { ...prev, index: (prev.index + 1) % prev.items.length } : null
                      )
                    }
                    className="btn-outline text-xs min-h-[38px] px-3.5"
                  >
                    <span>{t.common.next}</span>
                    <ChevronRight className="w-4 h-4 text-[var(--accent-text)]" aria-hidden="true" />
                  </button>
                </div>
              )}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
