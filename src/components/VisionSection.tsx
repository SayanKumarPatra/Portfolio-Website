import { Compass, Sparkles } from 'lucide-react';
import { motion } from 'motion/react';
import { useLanguage } from '../context/LanguageContext';
import { SectionHeading } from './SketchAccents';

export function VisionSection() {
  const { t } = useLanguage();

  return (
    <section id="vision" className="py-4 sm:py-5 lg:py-6 px-4 sm:px-6 lg:px-8">
      <div className="max-w-5xl mx-auto flex flex-col gap-3.5 sm:gap-4 lg:gap-5">
        <SectionHeading
          prefix={t.vision.titlePrefix}
          accent={t.vision.titleAccent}
          subtitle={t.vision.subtitle}
        />

        <div className="grid grid-cols-1 md:grid-cols-3 gap-3 sm:gap-3.5 lg:gap-4">
          {t.vision.pillars.map((pillar, index) => (
            <motion.div
              key={pillar.step}
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ duration: 0.3, delay: index * 0.06, ease: [0.16, 1, 0.3, 1] }}
              className="glass-card rounded-2xl p-4 sm:p-5 flex flex-col gap-2.5"
            >
              <div className="flex items-center justify-between">
                <span className="text-xs font-semibold text-[var(--accent-text)]">
                  {pillar.step}
                </span>
                {index === 2 ? (
                  <Sparkles className="w-4 h-4 text-[var(--accent-text)]" aria-hidden="true" />
                ) : (
                  <Compass className="w-4 h-4 text-[var(--accent-text)]" aria-hidden="true" />
                )}
              </div>

              <h3 className="font-display font-bold text-lg text-[var(--text-main)] leading-snug">
                {pillar.title}
              </h3>

              <p className="text-xs sm:text-sm text-[var(--text-muted)] leading-relaxed">
                {pillar.text}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
