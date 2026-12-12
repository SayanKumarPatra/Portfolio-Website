import { BookOpen, Code2, Download, ExternalLink, Github, Globe, Sparkles } from 'lucide-react';
import { motion } from 'motion/react';
import { PORTFOLIO_DATA } from '../config/portfolio';

const FOCUS_AREAS = [
  {
    icon: Code2,
    title: 'Web Development',
    detail: 'Building responsive websites and structured modern React applications.',
  },
  {
    icon: BookOpen,
    title: 'Educational Platforms',
    detail: 'Creating accessible online study systems and digital tools for students.',
  },
  {
    icon: Sparkles,
    title: 'Digital Products & UI',
    detail: 'Focusing on clean typography, smooth layouts, and mobile-first usability.',
  },
  {
    icon: Globe,
    title: 'Live Deployment',
    detail: 'Shipping production projects using Firebase Hosting, Vercel, and GitHub.',
  },
];

export function AboutSection() {
  const resumeUrl = PORTFOLIO_DATA.owner.resumeUrl.trim();

  return (
    <section id="about" className="py-10 sm:py-16 lg:py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          {/* Left Narrative */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-40px' }}
            transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-5 flex flex-col gap-4"
          >
            <div className="flex items-center gap-3">
              <span
                aria-hidden="true"
                className="w-8 h-[2px] rounded-full bg-gradient-to-r from-[#812BFF] to-[#D18BFF]"
              />
              <span className="text-xs font-mono tracking-wider uppercase text-[#D18BFF]">
                Introduction
              </span>
            </div>

            <h2 className="font-display font-bold text-2xl sm:text-3xl lg:text-4xl text-white text-balance">
              About <span className="text-purple-accent">Me</span>
            </h2>

            <p className="text-sm sm:text-base text-[#C9C5E8] leading-relaxed">
              I am <strong className="text-white font-semibold">Sayan Kumar Patra</strong>, a
              technology enthusiast and web developer passionate about crafting clean websites,
              modern web applications, and practical educational platforms.
            </p>

            <p className="text-sm sm:text-base text-[#C9C5E8] leading-relaxed">
              My project journey revolves around solving real everyday problems—from building
              organized study portals for students to designing responsive digital storefronts and
              deploying fast, maintainable web experiences.
            </p>

            <div className="flex flex-wrap items-center gap-3 pt-2">
              <a
                href={PORTFOLIO_DATA.owner.githubProfileUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-full bg-[#171044]/85 border border-[#B44CFF]/35 text-xs sm:text-sm font-semibold text-white hover:border-[#D18BFF] transition-colors whitespace-nowrap"
              >
                <Github className="w-4 h-4 text-[#D18BFF]" aria-hidden="true" />
                <span>GitHub Profile</span>
              </a>

              {resumeUrl ? (
                <a
                  href={resumeUrl}
                  download
                  className="btn-purple-gradient inline-flex items-center gap-2 px-4 py-2.5 rounded-full text-xs sm:text-sm font-semibold text-white whitespace-nowrap"
                >
                  <Download className="w-4 h-4" aria-hidden="true" />
                  <span>Download CV</span>
                </a>
              ) : (
                <a
                  href={PORTFOLIO_DATA.owner.websiteUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-4 py-2.5 rounded-full bg-[#090923]/75 border border-[#B44CFF]/25 text-xs sm:text-sm font-medium text-[#C9C5E8] hover:text-white hover:border-[#D18BFF]/60 transition-colors whitespace-nowrap"
                >
                  <ExternalLink className="w-3.5 h-3.5 text-[#D18BFF]" aria-hidden="true" />
                  <span>sayankumarpatra.web.app</span>
                </a>
              )}
            </div>
          </motion.div>

          {/* Right Focus Area Glass Cards */}
          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4">
            {FOCUS_AREAS.map((area, index) => {
              const IconComponent = area.icon;
              return (
                <motion.div
                  key={area.title}
                  initial={{ opacity: 0, y: 12 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: '-40px' }}
                  transition={{ duration: 0.3, delay: index * 0.05, ease: [0.16, 1, 0.3, 1] }}
                  className="glass-card rounded-2xl p-5 flex flex-col gap-3"
                >
                  <div className="w-10 h-10 rounded-xl bg-[#812BFF]/20 border border-[#B44CFF]/35 flex items-center justify-center">
                    <IconComponent className="w-5 h-5 text-[#D18BFF]" aria-hidden="true" />
                  </div>
                  <h3 className="font-display font-semibold text-base sm:text-lg text-white">
                    {area.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-[#C9C5E8] leading-relaxed">
                    {area.detail}
                  </p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
