import { CheckCircle2 } from 'lucide-react';
import { motion } from 'motion/react';
import { PORTFOLIO_DATA } from '../config/portfolio';

export function SkillsSection() {
  return (
    <section id="skills" className="py-10 sm:py-16 lg:py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto flex flex-col gap-7 sm:gap-10">
        {/* Centered Title */}
        <div className="flex flex-col items-center text-center gap-1.5">
          <div className="flex items-center justify-center gap-3.5 sm:gap-5">
            <span
              aria-hidden="true"
              className="w-10 sm:w-16 h-[1px] bg-gradient-to-r from-transparent to-[#B44CFF]/70"
            />
            <h2 className="font-display font-bold text-2xl sm:text-3xl lg:text-4xl text-white">
              Technical <span className="text-purple-accent">Skills</span>
            </h2>
            <span
              aria-hidden="true"
              className="w-10 sm:w-16 h-[1px] bg-gradient-to-l from-transparent to-[#B44CFF]/70"
            />
          </div>
          <p className="text-xs sm:text-sm text-[#C9C5E8] max-w-xl">
            Core technologies and tools actively used across my web applications and repositories
          </p>
        </div>

        {/* Grouped Glass Cards (Honest Skill Listing, Zero Fake Percentages) */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-6">
          {PORTFOLIO_DATA.skillGroups.map((group, groupIndex) => (
            <motion.div
              key={group.category}
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ duration: 0.3, delay: groupIndex * 0.06, ease: [0.16, 1, 0.3, 1] }}
              className="glass-card rounded-2xl p-5 sm:p-6 flex flex-col gap-4"
            >
              <div className="pb-3 border-b border-[#B44CFF]/20">
                <h3 className="font-display font-semibold text-base sm:text-lg text-white">
                  {group.category}
                </h3>
              </div>

              <ul className="flex flex-col gap-3">
                {group.skills.map((skill) => (
                  <li
                    key={skill.name}
                    className="flex items-center justify-between gap-3 py-1"
                  >
                    <span className="inline-flex items-center gap-2.5 text-sm font-medium text-white">
                      <CheckCircle2
                        className="w-4 h-4 text-[#B44CFF] shrink-0"
                        aria-hidden="true"
                      />
                      <span>{skill.name}</span>
                    </span>
                    <span className="text-xs font-mono text-[#C9C5E8]/85 text-right">
                      {skill.role}
                    </span>
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
