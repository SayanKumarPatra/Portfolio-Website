import { Download, GraduationCap, Heart, MapPin, Sparkles, User } from 'lucide-react';
import { motion } from 'motion/react';
import { PORTFOLIO_DATA } from '../config/portfolio';

function FactIcon({ label }: { label: string }) {
  const cls = 'w-4 h-4 text-[#D18BFF] shrink-0';
  if (label === 'From') return <MapPin className={cls} aria-hidden="true" />;
  if (label === 'Education' || label === 'College')
    return <GraduationCap className={cls} aria-hidden="true" />;
  if (label === 'Interest') return <Sparkles className={cls} aria-hidden="true" />;
  return <Heart className={cls} aria-hidden="true" />;
}

interface AboutSectionProps {
  onNavigate: (sectionId: string) => void;
}

export function AboutSection({ onNavigate }: AboutSectionProps) {
  const resumeUrl = PORTFOLIO_DATA.owner.resumeUrl.trim();

  return (
    <section id="about" className="py-7 sm:py-10 lg:py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-5xl mx-auto flex flex-col gap-5 sm:gap-7">
        {/* Centered Header matching Reference Screen 2 */}
        <div className="flex flex-col items-center text-center gap-1.5">
          <div className="flex items-center justify-center gap-3.5 sm:gap-5">
            <span
              aria-hidden="true"
              className="w-10 sm:w-16 h-[1px] bg-gradient-to-r from-transparent to-[#B44CFF]/70"
            />
            <h2 className="font-display font-bold text-2xl sm:text-3xl lg:text-4xl text-white">
              About <span className="text-purple-accent">Me</span>
            </h2>
            <span
              aria-hidden="true"
              className="w-10 sm:w-16 h-[1px] bg-gradient-to-l from-transparent to-[#B44CFF]/70"
            />
          </div>
          <p className="text-xs sm:text-sm text-[#C9C5E8]">Know More About Me</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 lg:gap-8 items-center">
          {/* Portrait Showcase */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-40px' }}
            transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-5 flex justify-center relative"
          >
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-6 rounded-full bg-[#812BFF]/30 blur-3xl"
            />
            <img
              src={PORTFOLIO_DATA.owner.portraitUrl}
              alt="Sayan Kumar Patra"
              loading="lazy"
              referrerPolicy="no-referrer"
              className="hero-portrait-mask relative z-10 w-44 sm:w-56 lg:w-full max-w-[290px] aspect-[4/5] object-cover object-top"
            />
          </motion.div>

          {/* Identity & Personal Snapshot Card matching Reference Screen 2 */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-40px' }}
            transition={{ duration: 0.35, delay: 0.05, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-7 glass-card rounded-2xl p-4 sm:p-6 flex flex-col gap-4"
          >
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-[#812BFF]/20 border border-[#B44CFF]/35 flex items-center justify-center shrink-0">
                <User className="w-5 h-5 text-[#D18BFF]" aria-hidden="true" />
              </div>
              <h3 className="font-display font-bold text-xl sm:text-2xl text-white">
                I&apos;m {PORTFOLIO_DATA.owner.fullName}
              </h3>
            </div>

            <p className="text-sm sm:text-base text-[#C9C5E8] leading-relaxed">
              A BCA student, web developer, and lifelong learner from Purba Medinipur, West Bengal.
              I love technology, creative problem solving, and building useful digital products
              while continuously learning from every stage of my personal and academic journey.
            </p>

            {/* Quick Facts Rows */}
            <dl className="flex flex-col divide-y divide-[#B44CFF]/15 border-t border-[#B44CFF]/20 pt-2">
              {PORTFOLIO_DATA.aboutFacts.map((fact) => (
                <div
                  key={fact.label}
                  className="py-2.5 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-1 sm:gap-4"
                >
                  <dt className="inline-flex items-center gap-2 text-xs sm:text-sm font-medium text-[#C9C5E8] shrink-0">
                    <FactIcon label={fact.label} />
                    <span>{fact.label}</span>
                  </dt>
                  <dd className="text-xs sm:text-sm font-semibold text-white sm:text-right">
                    {fact.value}
                  </dd>
                </div>
              ))}
            </dl>

            {/* CV Action / Ready Slot */}
            <div className="flex flex-wrap items-center gap-3 pt-1">
              {resumeUrl ? (
                <a
                  href={resumeUrl}
                  download
                  className="btn-purple-gradient inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-xs sm:text-sm font-semibold text-white whitespace-nowrap"
                >
                  <Download className="w-4 h-4" aria-hidden="true" />
                  <span>Download CV</span>
                </a>
              ) : (
                <a
                  href="#story"
                  onClick={() => onNavigate('story')}
                  className="btn-purple-gradient inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-xs sm:text-sm font-semibold text-white whitespace-nowrap"
                >
                  <span>Read My Story</span>
                </a>
              )}

              <a
                href="#contact"
                onClick={() => onNavigate('contact')}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#090923]/75 border border-[#B44CFF]/30 text-xs sm:text-sm font-semibold text-white hover:border-[#D18BFF] transition-colors whitespace-nowrap"
              >
                <span>Get in Touch</span>
              </a>

              {!resumeUrl && (
                <span className="text-[11px] font-mono text-[#C9C5E8]/70">
                  CV download activates once PDF is added
                </span>
              )}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
