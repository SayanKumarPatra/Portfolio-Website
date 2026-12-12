import { Award, BookOpen, Camera, FileSpreadsheet, GraduationCap } from 'lucide-react';
import { motion } from 'motion/react';
import { PORTFOLIO_DATA } from '../config/portfolio';

const COLLEGE_SLOTS = [
  {
    icon: Camera,
    title: 'College Photographs',
    note: 'Campus & BCA moments — ready to add',
  },
  {
    icon: FileSpreadsheet,
    title: 'Academic Records',
    note: 'Semester marksheets — ready to add',
  },
  {
    icon: Award,
    title: 'Certificates & Milestones',
    note: 'Seminars, workshops & awards — ready to add',
  },
];

export function EducationSection() {
  return (
    <section id="education" className="py-12 sm:py-16 lg:py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-5xl mx-auto flex flex-col gap-7 sm:gap-10">
        {/* Centered Header matching Reference Screen 4 */}
        <div className="flex flex-col items-center text-center gap-1.5">
          <div className="flex items-center justify-center gap-3.5 sm:gap-5">
            <span
              aria-hidden="true"
              className="w-10 sm:w-16 h-[1px] bg-gradient-to-r from-transparent to-[#B44CFF]/70"
            />
            <h2 className="font-display font-bold text-2xl sm:text-3xl lg:text-4xl text-white">
              My <span className="text-purple-accent">Education</span>
            </h2>
            <span
              aria-hidden="true"
              className="w-10 sm:w-16 h-[1px] bg-gradient-to-l from-transparent to-[#B44CFF]/70"
            />
          </div>
          <p className="text-xs sm:text-sm text-[#C9C5E8]">My Academic Journey</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-start">
          {/* Vertical Glowing Education Timeline (5 Verified Institutions) */}
          <div className="lg:col-span-7 relative pl-7 sm:pl-9 flex flex-col gap-4">
            <div
              aria-hidden="true"
              className="absolute left-[11px] sm:left-[15px] top-4 bottom-4 w-[2px] bg-gradient-to-b from-[#D18BFF] via-[#812BFF] to-[#B44CFF]/30"
            />

            {PORTFOLIO_DATA.educationTimeline.map((edu, index) => {
              const isCurrent = Boolean(edu.status);
              return (
                <motion.div
                  key={edu.id}
                  initial={{ opacity: 0, y: 12 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: '-40px' }}
                  transition={{ duration: 0.3, delay: index * 0.04, ease: [0.16, 1, 0.3, 1] }}
                  className="relative"
                >
                  <span
                    aria-hidden="true"
                    className={`absolute -left-[25px] sm:-left-[29px] top-6 w-4 h-4 rounded-full border-2 ${
                      isCurrent
                        ? 'bg-[#D18BFF] border-white shadow-[0_0_14px_rgba(209,139,255,0.9)]'
                        : 'bg-[#171044] border-[#B44CFF] shadow-[0_0_10px_rgba(129,43,255,0.5)]'
                    }`}
                  />

                  <div
                    className={`rounded-2xl p-4 sm:p-5 flex items-start gap-3.5 sm:gap-4 ${
                      isCurrent
                        ? 'glass-card border-[#D18BFF]/50'
                        : 'glass-card-interactive'
                    }`}
                  >
                    <div className="w-10 h-10 sm:w-11 sm:h-11 rounded-xl bg-gradient-to-br from-[#812BFF]/80 to-[#4C1D95] border border-[#D18BFF]/35 flex items-center justify-center shrink-0">
                      {edu.icon === 'graduation' ? (
                        <GraduationCap className="w-5 h-5 text-white" aria-hidden="true" />
                      ) : (
                        <BookOpen className="w-5 h-5 text-white" aria-hidden="true" />
                      )}
                    </div>

                    <div className="flex flex-col gap-1 min-w-0">
                      <h3 className="font-display font-bold text-sm sm:text-base text-white leading-snug">
                        {edu.institution}
                      </h3>
                      <p className="text-xs sm:text-sm font-medium text-[#D18BFF]">
                        {edu.level}
                      </p>
                      <p className="text-xs text-[#C9C5E8] leading-relaxed">{edu.details}</p>
                      {edu.status && (
                        <p className="text-xs font-mono text-emerald-300 pt-0.5">{edu.status}</p>
                      )}
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>

          {/* Dedicated College Journey Showcase Space (EIILM BCA) */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-40px' }}
            transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-5 glass-card rounded-2xl p-5 sm:p-6 flex flex-col gap-5"
          >
            <div className="flex flex-col gap-1.5 pb-4 border-b border-[#B44CFF]/20">
              <span className="text-xs font-mono uppercase tracking-wider text-[#D18BFF]">
                Current College Journey
              </span>
              <h3 className="font-display font-bold text-lg sm:text-xl text-white leading-snug">
                {PORTFOLIO_DATA.owner.college}
              </h3>
              <p className="text-xs sm:text-sm text-[#C9C5E8]">
                {PORTFOLIO_DATA.owner.degree} · {PORTFOLIO_DATA.owner.semester} · Admission:{' '}
                {PORTFOLIO_DATA.owner.admissionYear}
              </p>
            </div>

            <div className="flex flex-col gap-3">
              {COLLEGE_SLOTS.map((slot) => {
                const IconComponent = slot.icon;
                return (
                  <div
                    key={slot.title}
                    className="rounded-xl bg-[#090923]/65 border border-[#B44CFF]/20 p-3.5 flex items-center gap-3"
                  >
                    <div className="w-9 h-9 rounded-lg bg-[#812BFF]/20 border border-[#B44CFF]/30 flex items-center justify-center shrink-0">
                      <IconComponent className="w-4 h-4 text-[#D18BFF]" aria-hidden="true" />
                    </div>
                    <div className="min-w-0">
                      <p className="text-xs sm:text-sm font-semibold text-white">{slot.title}</p>
                      <p className="text-[11px] sm:text-xs text-[#C9C5E8]/80">{slot.note}</p>
                    </div>
                  </div>
                );
              })}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
