import { Compass, Sparkles } from 'lucide-react';
import { motion, useReducedMotion } from 'motion/react';
import { useLanguage } from '../context/LanguageContext';
import { LeftSectionHeading } from './SketchAccents';

export function VisionSection() {
  const { t } = useLanguage();
  const prefersReducedMotion = useReducedMotion();

  return (
    <section id="vision" className="py-3 sm:py-4 px-4 sm:px-6 lg:px-8">
      <div className="max-w-5xl mx-auto flex flex-col gap-3">
        <LeftSectionHeading
          prefix={t.vision.titlePrefix}
          accent={t.vision.titleAccent}
        />

        <div className="grid grid-cols-1 md:grid-cols-3 border-y border-white/10 divide-y md:divide-y-0 md:divide-x divide-white/10">
          {t.vision.pillars.map((pillar, index) => (
            <motion.div
              key={pillar.step}
              initial={prefersReducedMotion ? false : { opacity: 0, y: 8 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 'some' }}
              transition={{
                duration: prefersReducedMotion ? 0 : 0.28,
                delay: prefersReducedMotion ? 0 : index * 0.04,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="py-2.5 sm:py-3 md:px-4 md:first:pl-0 md:last:pr-0 flex flex-col gap-1"
            >
              <div className="flex items-center justify-between gap-2">
                <span className="text-[11px] font-semibold text-[#C084FC]">{pillar.step}</span>
                {index === 2 ? (
                  <Sparkles className="w-3.5 h-3.5 text-[#C084FC]" aria-hidden="true" />
                ) : (
                  <Compass className="w-3.5 h-3.5 text-[#C084FC]" aria-hidden="true" />
                )}
              </div>

              <h3 className="font-display font-semibold text-sm sm:text-[15px] text-[var(--text-main)] leading-snug">
                {pillar.title}
              </h3>

              <p className="text-xs sm:text-[13px] text-[var(--text-muted)] leading-snug">
                {pillar.text}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
