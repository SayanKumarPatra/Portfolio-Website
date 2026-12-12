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

type GalleryTab = 'artworks' | 'competitions' | 'certificates';

interface LightboxEntry {
  id: string;
  kind: 'Artwork' | 'Competition & Award' | 'Drawing Certificate';
  title: string;
  subtitle: string;
  meta: string;
  description: string;
  imageUrl?: string;
  isPlaceholder?: boolean;
}

const ARTWORK_FILTERS: ArtworkMedium[] = [
  'All',
  'Pencil Sketch',
  'Painting',
  'Portrait & Illustration',
];

export function ArtisticJourneySection() {
  const [activeTab, setActiveTab] = useState<GalleryTab>('artworks');
  const [mediumFilter, setMediumFilter] = useState<ArtworkMedium>('All');
  const [lightboxState, setLightboxState] = useState<{
    items: LightboxEntry[];
    index: number;
  } | null>(null);

  const journey = PORTFOLIO_DATA.artisticJourney;

  const filteredArtworks = useMemo(() => {
    if (mediumFilter === 'All') return journey.artworks;
    return journey.artworks.filter((art) => art.medium === mediumFilter);
  }, [journey.artworks, mediumFilter]);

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
    kind: 'Artwork',
    title: item.title,
    subtitle: item.medium,
    meta: item.year,
    description: item.description,
    imageUrl: item.imageUrl,
    isPlaceholder: item.isPlaceholder,
  }));

  const competitionEntries: LightboxEntry[] = journey.competitions.map((item) => ({
    id: item.id,
    kind: 'Competition & Award',
    title: item.eventTitle,
    subtitle: item.organizer,
    meta: `${item.recognition} · ${item.year}`,
    description: item.summary,
    imageUrl: item.imageUrl,
    isPlaceholder: item.isPlaceholder,
  }));

  const certificateEntries: LightboxEntry[] = journey.certificates.map((item) => ({
    id: item.id,
    kind: 'Drawing Certificate',
    title: item.title,
    subtitle: item.issuer,
    meta: item.year,
    description: item.details,
    imageUrl: item.imageUrl,
    isPlaceholder: item.isPlaceholder,
  }));

  return (
    <section id="drawing" className="py-7 sm:py-10 lg:py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto flex flex-col gap-5 sm:gap-7">
        {/* Centered Header */}
        <div className="flex flex-col items-center text-center gap-2">
          <div className="flex items-center justify-center gap-3.5 sm:gap-5">
            <span
              aria-hidden="true"
              className="w-8 sm:w-16 h-[1px] bg-gradient-to-r from-transparent to-[#B44CFF]/70"
            />
            <h2 className="font-display font-bold text-2xl sm:text-3xl lg:text-4xl text-white text-balance">
              My Drawing &amp; <span className="text-purple-accent">Artistic Journey</span>
            </h2>
            <span
              aria-hidden="true"
              className="w-8 sm:w-16 h-[1px] bg-gradient-to-l from-transparent to-[#B44CFF]/70"
            />
          </div>
          <p className="text-xs sm:text-sm text-[#C9C5E8] max-w-2xl">{journey.subtitle}</p>
        </div>

        {/* Narrative Intro & 3 Creative Pillars */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-40px' }}
          transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
          className="glass-card rounded-2xl p-4 sm:p-6 flex flex-col gap-4 sm:gap-5"
        >
          <p className="text-sm sm:text-base text-[#C9C5E8] leading-relaxed max-w-3xl">
            {journey.intro}
          </p>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-3 sm:gap-4">
            {journey.highlights.map((item, idx) => (
              <div
                key={item.title}
                className="rounded-xl bg-[#090923]/65 border border-[#B44CFF]/20 p-3.5 flex items-start gap-3"
              >
                <div className="w-9 h-9 rounded-lg bg-[#812BFF]/20 border border-[#B44CFF]/35 flex items-center justify-center shrink-0">
                  {idx === 0 ? (
                    <PenTool className="w-4 h-4 text-[#D18BFF]" aria-hidden="true" />
                  ) : idx === 1 ? (
                    <Palette className="w-4 h-4 text-[#D18BFF]" aria-hidden="true" />
                  ) : (
                    <Trophy className="w-4 h-4 text-amber-300" aria-hidden="true" />
                  )}
                </div>
                <div className="min-w-0">
                  <h3 className="font-display font-semibold text-sm sm:text-base text-white">
                    {item.title}
                  </h3>
                  <p className="text-xs text-[#C9C5E8] leading-relaxed mt-0.5">{item.detail}</p>
                </div>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Interactive Gallery Switcher Tabs (Artworks / Competitions & Awards / Drawing Certificates) */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div
            role="tablist"
            aria-label="Drawing and artistic showcase categories"
            className="inline-flex items-center p-1 rounded-2xl bg-[#110D35]/90 border border-[#B44CFF]/25 overflow-x-auto no-scrollbar max-w-full"
          >
            <button
              type="button"
              role="tab"
              aria-selected={activeTab === 'artworks'}
              onClick={() => setActiveTab('artworks')}
              className={`inline-flex items-center gap-2 px-3.5 sm:px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold whitespace-nowrap shrink-0 transition-all duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D18BFF] ${
                activeTab === 'artworks'
                  ? 'btn-purple-gradient text-white'
                  : 'text-[#C9C5E8] hover:text-white'
              }`}
            >
              <Brush className="w-4 h-4" aria-hidden="true" />
              <span>Artwork Gallery</span>
            </button>

            <button
              type="button"
              role="tab"
              aria-selected={activeTab === 'competitions'}
              onClick={() => setActiveTab('competitions')}
              className={`inline-flex items-center gap-2 px-3.5 sm:px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold whitespace-nowrap shrink-0 transition-all duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D18BFF] ${
                activeTab === 'competitions'
                  ? 'btn-purple-gradient text-white'
                  : 'text-[#C9C5E8] hover:text-white'
              }`}
            >
              <Trophy className="w-4 h-4" aria-hidden="true" />
              <span>Competitions &amp; Awards</span>
            </button>

            <button
              type="button"
              role="tab"
              aria-selected={activeTab === 'certificates'}
              onClick={() => setActiveTab('certificates')}
              className={`inline-flex items-center gap-2 px-3.5 sm:px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold whitespace-nowrap shrink-0 transition-all duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D18BFF] ${
                activeTab === 'certificates'
                  ? 'btn-purple-gradient text-white'
                  : 'text-[#C9C5E8] hover:text-white'
              }`}
            >
              <Award className="w-4 h-4" aria-hidden="true" />
              <span>Drawing Certificates</span>
            </button>
          </div>

          {/* Medium Sub-Filter only when viewing Artwork Gallery */}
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
                    className={`px-3 py-1.5 rounded-full text-xs font-medium whitespace-nowrap shrink-0 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D18BFF] ${
                      selected
                        ? 'bg-[#812BFF]/35 border border-[#D18BFF]/60 text-white'
                        : 'bg-[#171044]/60 border border-[#B44CFF]/20 text-[#C9C5E8] hover:text-white'
                    }`}
                  >
                    {medium}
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
                transition={{ duration: 0.25, delay: idx * 0.04 }}
                className="glass-card-interactive group w-full text-left rounded-2xl overflow-hidden flex flex-col focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D18BFF]"
              >
                <div className="relative w-full aspect-[16/10] sm:aspect-[4/3] bg-gradient-to-br from-[#23175C] via-[#130E3C] to-[#090923] border-b border-[#B44CFF]/20 overflow-hidden flex items-center justify-center">
                  {art.imageUrl ? (
                    <img
                      src={art.imageUrl}
                      alt={art.title}
                      loading="lazy"
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-300"
                    />
                  ) : (
                    <div className="p-6 flex flex-col items-center justify-center text-center gap-2.5">
                      <div className="w-12 h-12 rounded-2xl bg-[#812BFF]/25 border border-[#D18BFF]/35 flex items-center justify-center">
                        <Palette className="w-6 h-6 text-[#D18BFF]" aria-hidden="true" />
                      </div>
                      <span className="text-xs font-mono text-[#D18BFF]">
                        Artwork Frame · {art.medium}
                      </span>
                      <span className="text-[11px] text-[#C9C5E8]/80 max-w-[200px]">
                        Click to preview detail viewer
                      </span>
                    </div>
                  )}

                  <span
                    aria-hidden="true"
                    className="absolute top-3 right-3 w-8 h-8 rounded-lg bg-[#090923]/75 border border-[#B44CFF]/30 flex items-center justify-center text-[#D18BFF] group-hover:text-white group-hover:border-[#D18BFF] transition-colors"
                  >
                    <Expand className="w-4 h-4" />
                  </span>
                </div>

                <div className="p-4 sm:p-5 flex flex-col gap-1.5">
                  <div className="flex items-center justify-between gap-2 text-[11px] font-mono text-[#D18BFF]">
                    <span>{art.medium}</span>
                    <span className="text-[#C9C5E8]/75">{art.year}</span>
                  </div>
                  <h3 className="font-display font-bold text-base text-white leading-snug">
                    {art.title}
                  </h3>
                  <p className="text-xs text-[#C9C5E8] leading-relaxed line-clamp-2">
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
            {journey.competitions.map((comp, idx) => (
              <motion.button
                key={comp.id}
                type="button"
                onClick={() => openLightbox(competitionEntries, idx)}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.25, delay: idx * 0.05 }}
                className="glass-card-interactive group w-full text-left rounded-2xl p-4 sm:p-5 flex flex-col gap-3.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D18BFF]"
              >
                <div className="flex items-start justify-between gap-3">
                  <div className="flex items-start gap-3.5 min-w-0">
                    <div className="w-11 h-11 rounded-xl bg-amber-500/15 border border-amber-400/35 flex items-center justify-center shrink-0">
                      <Trophy className="w-5 h-5 text-amber-300" aria-hidden="true" />
                    </div>
                    <div className="min-w-0">
                      <h3 className="font-display font-bold text-base sm:text-lg text-white leading-snug">
                        {comp.eventTitle}
                      </h3>
                      <p className="text-xs text-[#D18BFF] mt-0.5">
                        {comp.organizer} · {comp.year}
                      </p>
                    </div>
                  </div>
                  <Expand
                    className="w-4 h-4 text-[#C9C5E8] group-hover:text-[#D18BFF] shrink-0 mt-1 transition-colors"
                    aria-hidden="true"
                  />
                </div>

                {comp.imageUrl && (
                  <img
                    src={comp.imageUrl}
                    alt={comp.eventTitle}
                    loading="lazy"
                    referrerPolicy="no-referrer"
                    className="w-full aspect-[16/9] rounded-xl object-cover border border-[#B44CFF]/25"
                  />
                )}

                <p className="text-xs font-mono text-amber-200/90">{comp.recognition}</p>
                <p className="text-xs sm:text-sm text-[#C9C5E8] leading-relaxed">{comp.summary}</p>
              </motion.button>
            ))}
          </div>
        )}

        {/* TAB 3: DRAWING CERTIFICATES GALLERY */}
        {activeTab === 'certificates' && (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3.5 sm:gap-4 lg:gap-5">
            {journey.certificates.map((cert, idx) => (
              <motion.button
                key={cert.id}
                type="button"
                onClick={() => openLightbox(certificateEntries, idx)}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.25, delay: idx * 0.04 }}
                className="glass-card-interactive group w-full text-left rounded-2xl overflow-hidden flex flex-col focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D18BFF]"
              >
                <div className="relative w-full aspect-[16/10] sm:aspect-[4/3] bg-gradient-to-br from-[#1C124E] via-[#120D38] to-[#090923] border-b border-[#B44CFF]/20 overflow-hidden flex items-center justify-center">
                  {cert.imageUrl ? (
                    <img
                      src={cert.imageUrl}
                      alt={cert.title}
                      loading="lazy"
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-300"
                    />
                  ) : (
                    <div className="p-6 flex flex-col items-center justify-center text-center gap-2.5">
                      <div className="w-12 h-12 rounded-2xl bg-amber-500/15 border border-amber-400/35 flex items-center justify-center">
                        <Award className="w-6 h-6 text-amber-300" aria-hidden="true" />
                      </div>
                      <span className="text-xs font-mono text-[#D18BFF]">
                        Drawing Certificate Photo
                      </span>
                      <span className="text-[11px] text-[#C9C5E8]/80">
                        Click to inspect full certificate viewer
                      </span>
                    </div>
                  )}

                  <span
                    aria-hidden="true"
                    className="absolute top-3 right-3 w-8 h-8 rounded-lg bg-[#090923]/75 border border-[#B44CFF]/30 flex items-center justify-center text-[#D18BFF] group-hover:text-white group-hover:border-[#D18BFF] transition-colors"
                  >
                    <Expand className="w-4 h-4" />
                  </span>
                </div>

                <div className="p-4 sm:p-5 flex flex-col gap-1.5">
                  <div className="flex items-center justify-between gap-2 text-[11px] font-mono text-[#D18BFF]">
                    <span className="truncate">{cert.issuer}</span>
                    <span className="text-[#C9C5E8]/75 shrink-0">{cert.year}</span>
                  </div>
                  <h3 className="font-display font-bold text-base text-white leading-snug">
                    {cert.title}
                  </h3>
                  <p className="text-xs text-[#C9C5E8] leading-relaxed line-clamp-2">
                    {cert.details}
                  </p>
                </div>
              </motion.button>
            ))}
          </div>
        )}
      </div>

      {/* Fullscreen Interactive Gallery Lightbox Modal (Supports Next/Prev + Keyboard Navigation) */}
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
            className="fixed inset-0 z-50 bg-[#050418]/90 backdrop-blur-md flex items-center justify-center p-4"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: 8 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 8 }}
              transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
              className="glass-card w-full max-w-2xl rounded-2xl p-5 sm:p-6 flex flex-col gap-4 max-h-[90vh] overflow-y-auto"
            >
              <div className="flex items-start justify-between gap-3 pb-3 border-b border-[#B44CFF]/25">
                <div>
                  <p className="text-xs font-mono text-[#D18BFF]">
                    {currentLightboxItem.kind} · {currentLightboxItem.subtitle}
                  </p>
                  <h3
                    id="art-lightbox-title"
                    className="font-display font-bold text-lg sm:text-xl text-white mt-0.5"
                  >
                    {currentLightboxItem.title}
                  </h3>
                </div>
                <button
                  type="button"
                  aria-label="Close gallery viewer"
                  onClick={() => setLightboxState(null)}
                  className="w-9 h-9 rounded-xl bg-[#090923]/75 border border-[#B44CFF]/30 flex items-center justify-center text-white hover:border-[#D18BFF] transition-colors shrink-0"
                >
                  <X className="w-4 h-4" aria-hidden="true" />
                </button>
              </div>

              {currentLightboxItem.imageUrl ? (
                <div className="rounded-xl bg-[#090923] border border-[#B44CFF]/25 overflow-hidden flex items-center justify-center">
                  <img
                    src={currentLightboxItem.imageUrl}
                    alt={currentLightboxItem.title}
                    referrerPolicy="no-referrer"
                    className="w-full max-h-[55vh] object-contain"
                  />
                </div>
              ) : (
                <div className="rounded-xl border border-dashed border-[#B44CFF]/35 bg-[#090923]/65 py-10 px-6 flex flex-col items-center justify-center text-center gap-2.5">
                  <ImageIcon className="w-8 h-8 text-[#D18BFF]" aria-hidden="true" />
                  <p className="text-sm font-semibold text-white">
                    Ready for Your High-Resolution Image
                  </p>
                  <p className="text-xs text-[#C9C5E8] max-w-md leading-relaxed">
                    Upload your photo inside{' '}
                    <span className="font-mono text-[#D18BFF]">public/assets/art/</span> and set{' '}
                    <span className="font-mono text-[#D18BFF]">imageUrl</span> in{' '}
                    <span className="font-mono text-[#D18BFF]">
                      PORTFOLIO_DATA.artisticJourney
                    </span>
                    .
                  </p>
                </div>
              )}

              <div className="flex flex-col gap-1.5">
                <p className="text-xs font-mono text-[#D18BFF]">{currentLightboxItem.meta}</p>
                <p className="text-xs sm:text-sm text-[#C9C5E8] leading-relaxed">
                  {currentLightboxItem.description}
                </p>
              </div>

              {lightboxState.items.length > 1 && (
                <div className="flex items-center justify-between gap-3 pt-3 border-t border-[#B44CFF]/20">
                  <button
                    type="button"
                    onClick={() =>
                      setLightboxState((prev) =>
                        prev
                          ? {
                              ...prev,
                              index:
                                (prev.index - 1 + prev.items.length) % prev.items.length,
                            }
                          : null
                      )
                    }
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-[#090923]/75 border border-[#B44CFF]/30 text-xs font-semibold text-white hover:border-[#D18BFF] transition-colors"
                  >
                    <ChevronLeft className="w-4 h-4 text-[#D18BFF]" aria-hidden="true" />
                    <span>Previous</span>
                  </button>

                  <span className="text-xs font-mono text-[#C9C5E8] tabular-nums">
                    {lightboxState.index + 1} / {lightboxState.items.length}
                  </span>

                  <button
                    type="button"
                    onClick={() =>
                      setLightboxState((prev) =>
                        prev
                          ? { ...prev, index: (prev.index + 1) % prev.items.length }
                          : null
                      )
                    }
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-[#090923]/75 border border-[#B44CFF]/30 text-xs font-semibold text-white hover:border-[#D18BFF] transition-colors"
                  >
                    <span>Next</span>
                    <ChevronRight className="w-4 h-4 text-[#D18BFF]" aria-hidden="true" />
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
