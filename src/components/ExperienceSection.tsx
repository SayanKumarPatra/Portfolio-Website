import { Briefcase, CheckCircle2, Mail } from 'lucide-react';
import { motion } from 'motion/react';
import { PORTFOLIO_DATA } from '../config/portfolio';

export function ExperienceSection() {
  return (
    <section id="experience" className="py-7 sm:py-10 lg:py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto flex flex-col gap-5 sm:gap-7">
        {/* Centered Header matching Reference Screen 7 */}
        <div className="flex flex-col items-center text-center gap-1.5">
          <div className="flex items-center justify-center gap-3.5 sm:gap-5">
            <span
              aria-hidden="true"
              className="w-10 sm:w-16 h-[1px] bg-gradient-to-r from-transparent to-[#B44CFF]/70"
            />
            <h2 className="font-display font-bold text-2xl sm:text-3xl lg:text-4xl text-white">
              My <span className="text-purple-accent">Experience</span>
            </h2>
            <span
              aria-hidden="true"
              className="w-10 sm:w-16 h-[1px] bg-gradient-to-l from-transparent to-[#B44CFF]/70"
            />
          </div>
          <p className="text-xs sm:text-sm text-[#C9C5E8]">What I Have Learned So Far</p>
        </div>

        <div className="flex flex-col gap-3.5 sm:gap-4">
          {PORTFOLIO_DATA.experiences.map((exp, index) => (
            <motion.div
              key={exp.id}
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ duration: 0.35, delay: index * 0.05, ease: [0.16, 1, 0.3, 1] }}
              className="glass-card rounded-2xl p-4 sm:p-6 flex flex-col gap-4"
            >
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2.5 pb-3.5 border-b border-[#B44CFF]/20">
                <div className="flex items-center gap-3.5">
                  <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-[#812BFF]/35 to-[#171044] border border-[#B44CFF]/40 flex items-center justify-center shrink-0">
                    <Briefcase className="w-6 h-6 text-[#D18BFF]" aria-hidden="true" />
                  </div>
                  <div>
                    <h3 className="font-display font-bold text-lg sm:text-xl text-white">
                      {exp.organization}
                    </h3>
                    <p className="text-xs sm:text-sm text-[#C9C5E8]">{exp.role}</p>
                  </div>
                </div>

                <span className="self-start sm:self-auto font-mono text-xs font-semibold text-[#D18BFF]">
                  {exp.duration}
                </span>
              </div>

              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {exp.highlights.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-2.5 text-xs sm:text-sm text-white/95 leading-relaxed"
                  >
                    <CheckCircle2
                      className="w-4 h-4 text-[#B44CFF] shrink-0 mt-0.5"
                      aria-hidden="true"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}

          {/* Extensible Other Experiences Card matching Reference Screen 7 */}
          <div className="glass-card rounded-2xl p-4 sm:p-5 flex items-center gap-3.5">
            <div className="w-11 h-11 rounded-xl bg-[#812BFF]/20 border border-[#B44CFF]/30 flex items-center justify-center shrink-0">
              <Mail className="w-5 h-5 text-[#D18BFF]" aria-hidden="true" />
            </div>
            <div>
              <h3 className="font-display font-semibold text-base text-white">Other Experiences</h3>
              <p className="text-xs sm:text-sm text-[#C9C5E8]">
                Future internships, freelance collaborations, and academic experiences will be added
                here as my career grows.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
