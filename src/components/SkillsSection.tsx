import {
  Award,
  Code2,
  Lightbulb,
  Megaphone,
  MessageSquare,
  Mic,
  Users,
} from 'lucide-react';
import { motion } from 'motion/react';
import { PORTFOLIO_DATA } from '../config/portfolio';

function ProSkillIcon({
  icon,
}: {
  icon: (typeof PORTFOLIO_DATA.professionalSkills)[number]['icon'];
}) {
  const cls = 'w-5 h-5 text-[#D18BFF] shrink-0';
  switch (icon) {
    case 'megaphone':
      return <Megaphone className={cls} aria-hidden="true" />;
    case 'message':
      return <MessageSquare className={cls} aria-hidden="true" />;
    case 'users':
      return <Users className={cls} aria-hidden="true" />;
    case 'award':
      return <Award className={cls} aria-hidden="true" />;
    case 'mic':
      return <Mic className={cls} aria-hidden="true" />;
    case 'lightbulb':
      return <Lightbulb className={cls} aria-hidden="true" />;
  }
}

export function SkillsSection() {
  return (
    <section id="skills" className="py-12 sm:py-16 lg:py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-5xl mx-auto flex flex-col gap-7 sm:gap-10">
        {/* Centered Header matching Reference Screen 8 */}
        <div className="flex flex-col items-center text-center gap-1.5">
          <div className="flex items-center justify-center gap-3.5 sm:gap-5">
            <span
              aria-hidden="true"
              className="w-10 sm:w-16 h-[1px] bg-gradient-to-r from-transparent to-[#B44CFF]/70"
            />
            <h2 className="font-display font-bold text-2xl sm:text-3xl lg:text-4xl text-white">
              My <span className="text-purple-accent">Skills</span>
            </h2>
            <span
              aria-hidden="true"
              className="w-10 sm:w-16 h-[1px] bg-gradient-to-l from-transparent to-[#B44CFF]/70"
            />
          </div>
          <p className="text-xs sm:text-sm text-[#C9C5E8]">
            A Blend of Technical &amp; Professional Skills
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 sm:gap-6">
          {/* Technical Skills Panel */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-40px' }}
            transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-7 glass-card rounded-2xl p-5 sm:p-6 flex flex-col gap-5"
          >
            <div className="flex items-center gap-2.5 pb-3 border-b border-[#B44CFF]/20">
              <Code2 className="w-5 h-5 text-[#D18BFF]" aria-hidden="true" />
              <h3 className="font-display font-bold text-lg text-white">
                Technical <span className="text-purple-accent">Skills</span>
              </h3>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 lg:grid-cols-3 xl:grid-cols-5 gap-2.5 sm:gap-3">
              {PORTFOLIO_DATA.technicalSkills.map((skill) => (
                <div
                  key={skill.name}
                  className="rounded-xl bg-[#090923]/70 border border-[#B44CFF]/20 hover:border-[#D18BFF]/50 transition-colors p-3 flex flex-col items-center justify-center text-center gap-1.5"
                >
                  <span
                    aria-hidden="true"
                    className="w-8 h-8 rounded-lg bg-[#171044] border border-[#B44CFF]/30 flex items-center justify-center font-mono text-xs font-bold"
                    style={{ color: skill.accent }}
                  >
                    {skill.name.slice(0, 2).toUpperCase()}
                  </span>
                  <span className="text-xs font-semibold text-white leading-tight">
                    {skill.name}
                  </span>
                  <span className="text-[10px] font-mono text-[#C9C5E8]/75 leading-tight">
                    {skill.category}
                  </span>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Professional Skills Panel */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-40px' }}
            transition={{ duration: 0.35, delay: 0.05, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-5 glass-card rounded-2xl p-5 sm:p-6 flex flex-col gap-5"
          >
            <div className="flex items-center gap-2.5 pb-3 border-b border-[#B44CFF]/20">
              <Users className="w-5 h-5 text-[#D18BFF]" aria-hidden="true" />
              <h3 className="font-display font-bold text-lg text-white">
                Professional <span className="text-purple-accent">Skills</span>
              </h3>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-2 gap-2.5 sm:gap-3">
              {PORTFOLIO_DATA.professionalSkills.map((skill) => (
                <div
                  key={skill.name}
                  className="rounded-xl bg-[#090923]/70 border border-[#B44CFF]/20 hover:border-[#D18BFF]/50 transition-colors p-3.5 flex flex-col items-center justify-center text-center gap-1.5"
                >
                  <div className="w-9 h-9 rounded-lg bg-[#812BFF]/20 border border-[#B44CFF]/30 flex items-center justify-center">
                    <ProSkillIcon icon={skill.icon} />
                  </div>
                  <span className="text-xs font-semibold text-white leading-tight">
                    {skill.name}
                  </span>
                  <span className="text-[10px] text-[#C9C5E8]/80 leading-snug">
                    {skill.detail}
                  </span>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
