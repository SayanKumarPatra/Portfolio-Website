import { Award, Image as ImageIcon, Trophy } from 'lucide-react';
import { motion } from 'motion/react';
import { PORTFOLIO_DATA } from '../config/portfolio';

export function AchievementsSection() {
  return (
    <section id="achievements" className="py-7 sm:py-10 lg:py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-5xl mx-auto flex flex-col gap-5 sm:gap-7">
        <div className="flex flex-col items-center text-center gap-1.5">
          <div className="flex items-center justify-center gap-3.5 sm:gap-5">
            <span
              aria-hidden="true"
              className="w-10 sm:w-16 h-[1px] bg-gradient-to-r from-transparent to-[#B44CFF]/70"
            />
            <h2 className="font-display font-bold text-2xl sm:text-3xl lg:text-4xl text-white">
              My <span className="text-purple-accent">Achievements</span>
            </h2>
            <span
              aria-hidden="true"
              className="w-10 sm:w-16 h-[1px] bg-gradient-to-l from-transparent to-[#B44CFF]/70"
            />
          </div>
          <p className="text-xs sm:text-sm text-[#C9C5E8]">
            Personal milestones, academic determination, and room for upcoming honors
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-3.5 sm:gap-4 lg:gap-5">
          {PORTFOLIO_DATA.achievements.map((item, index) => (
            <motion.article
              key={item.id}
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ duration: 0.3, delay: index * 0.05, ease: [0.16, 1, 0.3, 1] }}
              className={`rounded-2xl p-4 sm:p-5 flex flex-col gap-3 ${
                item.isPlaceholder
                  ? 'glass-card border-dashed border-[#B44CFF]/35'
                  : 'glass-card-interactive'
              }`}
            >
              <div className="w-10 h-10 rounded-xl bg-[#812BFF]/20 border border-[#B44CFF]/35 flex items-center justify-center">
                {item.isPlaceholder ? (
                  <ImageIcon className="w-5 h-5 text-[#D18BFF]" aria-hidden="true" />
                ) : index === 0 ? (
                  <Trophy className="w-5 h-5 text-amber-300" aria-hidden="true" />
                ) : (
                  <Award className="w-5 h-5 text-[#D18BFF]" aria-hidden="true" />
                )}
              </div>

              <div className="flex flex-col gap-1">
                <span className="text-[11px] font-mono text-[#D18BFF]">{item.context}</span>
                <h3 className="font-display font-bold text-base sm:text-lg text-white leading-snug">
                  {item.title}
                </h3>
              </div>

              <p className="text-xs sm:text-sm text-[#C9C5E8] leading-relaxed">
                {item.description}
              </p>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
