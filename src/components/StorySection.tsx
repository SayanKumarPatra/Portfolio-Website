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
  const [expandedId, setExpandedId] = useState<string>(PORTFOLIO_DATA.storyChapters[0].id);

  return (
    <section id="story" className="py-12 sm:py-16 lg:py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto flex flex-col gap-7 sm:gap-10">
        {/* Centered Header matching Reference Screen 3 */}
        <div className="flex flex-col items-center text-center gap-1.5">
          <div className="flex items-center justify-center gap-3.5 sm:gap-5">
            <span
              aria-hidden="true"
              className="w-10 sm:w-16 h-[1px] bg-gradient-to-r from-transparent to-[#B44CFF]/70"
            />
            <h2 className="font-display font-bold text-2xl sm:text-3xl lg:text-4xl text-white">
              My <span className="text-purple-accent">Story</span>
            </h2>
            <span
              aria-hidden="true"
              className="w-10 sm:w-16 h-[1px] bg-gradient-to-l from-transparent to-[#B44CFF]/70"
            />
          </div>
          <p className="text-xs sm:text-sm text-[#C9C5E8]">
            My Journey – From My Roots to My Dreams
          </p>
        </div>

        {/* Interactive Vertical Glowing Purple Timeline */}
        <div className="relative pl-7 sm:pl-9 flex flex-col gap-4">
          {/* Connecting Vertical Glow Rail */}
          <div
            aria-hidden="true"
            className="absolute left-[11px] sm:left-[15px] top-4 bottom-4 w-[2px] bg-gradient-to-b from-[#D18BFF] via-[#812BFF] to-[#B44CFF]/25"
          />

          {PORTFOLIO_DATA.storyChapters.map((chapter, index) => {
            const isExpanded = expandedId === chapter.id;

            return (
              <motion.div
                key={chapter.id}
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-40px' }}
                transition={{ duration: 0.3, delay: index * 0.04, ease: [0.16, 1, 0.3, 1] }}
                className="relative"
              >
                {/* Glowing Timeline Node */}
                <span
                  aria-hidden="true"
                  className={`absolute -left-[25px] sm:-left-[29px] top-6 w-4 h-4 rounded-full border-2 transition-colors ${
                    isExpanded
                      ? 'bg-[#D18BFF] border-white shadow-[0_0_16px_rgba(209,139,255,0.9)]'
                      : 'bg-[#171044] border-[#B44CFF] shadow-[0_0_10px_rgba(129,43,255,0.6)]'
                  }`}
                />

                <button
                  type="button"
                  aria-expanded={isExpanded}
                  onClick={() =>
                    setExpandedId((prev) => (prev === chapter.id ? '' : chapter.id))
                  }
                  className={`w-full text-left rounded-2xl p-4 sm:p-5 transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D18BFF] ${
                    isExpanded
                      ? 'glass-card border-[#D18BFF]/50 shadow-[0_10px_32px_-10px_rgba(129,43,255,0.4)]'
                      : 'glass-card-interactive'
                  }`}
                >
                  <div className="flex items-start gap-3.5 sm:gap-4">
                    <div className="w-10 h-10 sm:w-11 sm:h-11 rounded-xl bg-gradient-to-br from-[#812BFF] to-[#B44CFF]/80 flex items-center justify-center shrink-0 shadow-[0_4px_14px_rgba(129,43,255,0.45)]">
                      <ChapterIcon icon={chapter.icon} />
                    </div>

                    <div className="flex-1 min-w-0 flex flex-col gap-1">
                      <div className="flex items-start justify-between gap-2">
                        <div>
                          <span className="text-[11px] font-mono text-[#D18BFF]">
                            {chapter.phase}
                          </span>
                          <h3 className="font-display font-bold text-base sm:text-lg text-white leading-snug">
                            {chapter.title}
                          </h3>
                        </div>
                        <ChevronDown
                          className={`w-4 h-4 text-[#C9C5E8] shrink-0 mt-1 transition-transform duration-200 ${
                            isExpanded ? 'rotate-180 text-[#D18BFF]' : ''
                          }`}
                          aria-hidden="true"
                        />
                      </div>

                      <p className="text-xs sm:text-sm text-[#C9C5E8] leading-relaxed">
                        {chapter.summary}
                      </p>

                      {isExpanded && (
                        <p className="mt-2 pt-2.5 border-t border-[#B44CFF]/20 text-xs sm:text-sm text-white/90 leading-relaxed">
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
