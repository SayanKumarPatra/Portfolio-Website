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
import { motion, useReducedMotion } from 'motion/react';
import { useState } from 'react';
import { PORTFOLIO_DATA, type StoryChapter } from '../config/portfolio';
import { useLanguage } from '../context/LanguageContext';
import { LeftSectionHeading } from './SketchAccents';

function ChapterIcon({ icon }: { icon: StoryChapter['icon'] }) {
  const cls = 'w-4 h-4 text-[#C084FC] shrink-0';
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
  const prefersReducedMotion = useReducedMotion();
  const [expandedId, setExpandedId] = useState<string>(PORTFOLIO_DATA.storyChapters[0].id);

  return (
    <section id="story" className="py-3 sm:py-4 px-4 sm:px-6 lg:px-8">
      <div className="max-w-5xl mx-auto flex flex-col gap-3">
        <LeftSectionHeading
          prefix={t.story.titlePrefix}
          accent={t.story.titleAccent}
        />

        {/* Compact Interactive Timeline with subtle dashed rail */}
        <div className="relative pl-6 sm:pl-7 flex flex-col border-t border-white/10">
          <div
            aria-hidden="true"
            className="sketch-rail absolute left-[7px] sm:left-[9px] top-3.5 bottom-3.5"
          />

          {t.story.chapters.map((chapter, index) => {
            const isExpanded = expandedId === chapter.id;
            const iconKey = PORTFOLIO_DATA.storyChapters[index]?.icon ?? 'book';

            return (
              <motion.div
                key={chapter.id}
                initial={prefersReducedMotion ? false : { opacity: 0, y: 8 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 'some' }}
                transition={{
                  duration: prefersReducedMotion ? 0 : 0.28,
                  delay: prefersReducedMotion ? 0 : index * 0.035,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="relative border-b border-white/10"
              >
                <span
                  aria-hidden="true"
                  className={`absolute -left-[22px] sm:-left-[24px] top-3.5 w-3.5 h-3.5 rounded-full border-2 transition-colors ${
                    isExpanded
                      ? 'bg-[var(--accent-primary)] border-white'
                      : 'bg-[var(--canvas-bg)] border-[var(--accent-primary)]/65'
                  }`}
                />

                <button
                  type="button"
                  aria-expanded={isExpanded}
                  onClick={() =>
                    setExpandedId((prev) => (prev === chapter.id ? '' : chapter.id))
                  }
                  className="w-full min-h-[44px] text-left py-2.5 sm:py-3 px-1 hover:bg-white/[0.02] transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#A855F7]/70"
                >
                  <div className="flex items-start gap-2.5">
                    <div className="pt-0.5 shrink-0">
                      <ChapterIcon icon={iconKey} />
                    </div>

                    <div className="flex-1 min-w-0 flex flex-col gap-0.5">
                      <div className="flex items-start justify-between gap-2">
                        <div className="min-w-0">
                          <span className="text-[10.5px] font-semibold text-[#C084FC]">
                            {chapter.phase}
                          </span>
                          <h3 className="font-display font-semibold text-sm sm:text-[15px] text-[var(--text-main)] leading-snug">
                            {chapter.title}
                          </h3>
                        </div>
                        <ChevronDown
                          className={`w-4 h-4 text-white/45 shrink-0 mt-1 transition-transform duration-200 ${
                            isExpanded ? 'rotate-180 text-[#C084FC]' : ''
                          }`}
                          aria-hidden="true"
                        />
                      </div>

                      <p className="text-xs sm:text-[13px] text-[var(--text-muted)] leading-snug">
                        {chapter.summary}
                      </p>

                      {isExpanded && (
                        <p className="mt-1.5 pt-1.5 border-t border-white/10 text-xs sm:text-[13px] text-white/90 leading-relaxed">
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
