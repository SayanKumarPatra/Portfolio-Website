import {
  BookOpen,
  Briefcase,
  ChevronDown,
  GraduationCap,
  Home,
  RefreshCw,
  School,
  TrendingUp,
} from 'lucide-react';
import { motion } from 'motion/react';
import { useState } from 'react';
import { PORTFOLIO_DATA, type StoryChapter } from '../config/portfolio';
import { useLanguage } from '../context/LanguageContext';

function ChapterIcon({ icon }: { icon: StoryChapter['icon'] }) {
  const cls = 'w-5 h-5 text-white shrink-0';
  switch (icon) {
    case 'home':
      return <Home className={cls} aria-hidden="true" />;
    case 'book':
      return <BookOpen className={cls} aria-hidden="true" />;
    case 'refresh':
      return <RefreshCw className={cls} aria-hidden="true" />;
    case 'trending':
      return <TrendingUp className={cls} aria-hidden="true" />;
    case 'school':
      return <School className={cls} aria-hidden="true" />;
    case 'briefcase':
      return <Briefcase className={cls} aria-hidden="true" />;
    case 'graduation':
      return <GraduationCap className={cls} aria-hidden="true" />;
  }
}

export function StorySection() {
  const { t } = useLanguage();
  const [expandedId, setExpandedId] = useState<string>(PORTFOLIO_DATA.storyChapters[0].id);

  return (
    <section id="story" className="py-4 sm:py-5 lg:py-6 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto flex flex-col gap-3.5 sm:gap-4 lg:gap-5">
        {/* Centered Header */}
        <div className="flex flex-col items-center text-center gap-1.5">
          <div className="flex items-center justify-center gap-3.5 sm:gap-5">
            <span
              aria-hidden="true"
              className="w-10 sm:w-16 h-[1px] bg-gradient-to-r from-transparent to-[var(--accent-primary)]/60"
            />
            <h2 className="font-display font-bold text-2xl sm:text-3xl lg:text-4xl text-[var(--text-main)]">
              {t.story.titlePrefix}{' '}
              <span className="text-purple-accent">{t.story.titleAccent}</span>
            </h2>
            <span
              aria-hidden="true"
              className="w-10 sm:w-16 h-[1px] bg-gradient-to-l from-transparent to-[var(--accent-primary)]/60"
            />
          </div>
          <p className="text-xs sm:text-sm text-[var(--text-muted)]">{t.story.subtitle}</p>
        </div>

        {/* Interactive Vertical Timeline */}
        <div className="relative pl-7 sm:pl-9 flex flex-col gap-3">
          {/* Connecting Vertical Rail */}
          <div
            aria-hidden="true"
            className="absolute left-[11px] sm:left-[15px] top-4 bottom-4 w-[2px] bg-gradient-to-b from-[var(--accent-primary)] via-[var(--accent-primary)]/60 to-[var(--border-subtle)]"
          />

          {t.story.chapters.map((chapter, index) => {
            const isExpanded = expandedId === chapter.id;
            const iconKey = PORTFOLIO_DATA.storyChapters[index]?.icon ?? 'book';

            return (
              <motion.div
                key={chapter.id}
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-40px' }}
                transition={{ duration: 0.3, delay: index * 0.04, ease: [0.16, 1, 0.3, 1] }}
                className="relative"
              >
                {/* Timeline Node */}
                <span
                  aria-hidden="true"
                  className={`absolute -left-[25px] sm:-left-[29px] top-6 w-4 h-4 rounded-full border-2 transition-colors ${
                    isExpanded
                      ? 'bg-[var(--accent-primary)] border-white dark:border-white shadow-sm'
                      : 'bg-[var(--canvas-bg)] border-[var(--accent-primary)]/60'
                  }`}
                />

                <button
                  type="button"
                  aria-expanded={isExpanded}
                  onClick={() =>
                    setExpandedId((prev) => (prev === chapter.id ? '' : chapter.id))
                  }
                  className={`w-full text-left rounded-2xl p-4 sm:p-5 transition-all duration-150 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-text)] ${
                    isExpanded
                      ? 'glass-card border-[var(--border-strong)]'
                      : 'glass-card-interactive'
                  }`}
                >
                  <div className="flex items-start gap-3.5 sm:gap-4">
                    <div className="w-10 h-10 sm:w-11 sm:h-11 rounded-xl bg-[var(--accent-primary)] flex items-center justify-center shrink-0">
                      <ChapterIcon icon={iconKey} />
                    </div>

                    <div className="flex-1 min-w-0 flex flex-col gap-1">
                      <div className="flex items-start justify-between gap-2">
                        <div>
                          <span className="text-[11px] font-semibold text-[var(--accent-text)]">
                            {chapter.phase}
                          </span>
                          <h3 className="font-display font-bold text-base sm:text-lg text-[var(--text-main)] leading-snug">
                            {chapter.title}
                          </h3>
                        </div>
                        <ChevronDown
                          className={`w-4 h-4 text-[var(--text-muted)] shrink-0 mt-1 transition-transform duration-200 ${
                            isExpanded ? 'rotate-180 text-[var(--accent-text)]' : ''
                          }`}
                          aria-hidden="true"
                        />
                      </div>

                      <p className="text-xs sm:text-sm text-[var(--text-muted)] leading-relaxed">
                        {chapter.summary}
                      </p>

                      {isExpanded && (
                        <p className="mt-2 pt-2.5 border-t border-[var(--border-subtle)] text-xs sm:text-sm text-[var(--text-main)] leading-relaxed">
                          {chapter.details}
                        </p>
                      )}
                    </div>
                  </div>
                </button>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
