import { useLanguage } from '../context/LanguageContext';
import { LeftSectionHeading } from './SketchAccents';

const EXPERIENCE_ICON_SRC = '/assets/aistudio/image_919a2032.png';

const COMPACT_DESCRIPTIONS: Record<string, Record<'en' | 'bn' | 'hi', string>> = {
  'smart-value': {
    en: 'Learned network marketing fundamentals, marketing and communication skills, team building, foundational leadership, public speaking, personal confidence and practical team collaboration.',
    bn: 'নেটওয়ার্ক মার্কেটিং-এর মৌলিক বিষয়, মার্কেটিং ও যোগাযোগ দক্ষতা, টিম বিল্ডিং, প্রাথমিক নেতৃত্ব, পাবলিক স্পিকিং, ব্যক্তিগত আত্মবিশ্বাস এবং দলে একসাথে কাজ করার বাস্তব অভিজ্ঞতা অর্জন করেছি।',
    hi: 'नेटवर्क मार्केटिंग की मूल बातें, मार्केटिंग और संवाद कौशल, टीम बिल्डिंग, बुनियादी नेतृत्व, पब्लिक स्पीकिंग, व्यक्तिगत आत्मविश्वास और टीम के साथ व्यावहारिक सहयोग सीखा।',
  },
};

function formatCompactDuration(duration: string): string {
  return duration.replace(/^(Duration|সময়কাল|अवधि)\s*:\s*/i, '').trim();
}

export function ExperienceSection() {
  const { t, language } = useLanguage();

  return (
    <section id="experience" className="py-2 sm:py-3 px-4 sm:px-6 lg:px-8">
      <div className="max-w-5xl mx-auto flex flex-col gap-2">
        <LeftSectionHeading
          prefix={t.experience.titlePrefix}
          accent={t.experience.titleAccent}
        />

        <div className="flex flex-col border-t border-white/12">
          {t.experience.items.map((exp) => {
            const compactDescription =
              COMPACT_DESCRIPTIONS[exp.id]?.[language] ?? exp.highlights.join(' ');
            const durationText = formatCompactDuration(exp.duration);

            return (
              <article
                key={exp.id}
                className="py-2.5 sm:py-3 border-b border-white/12 flex flex-col gap-1.5 sm:gap-1"
              >
                <div className="flex items-center gap-2.5 min-w-0">
                  <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-[6px] bg-white overflow-hidden shrink-0 flex items-center justify-center p-0.5">
                    <img
                      src={EXPERIENCE_ICON_SRC}
                      alt={exp.organization}
                      className="w-full h-full object-contain"
                      loading="lazy"
                      decoding="async"
                    />
                  </div>

                  <div className="flex-1 min-w-0 flex flex-col justify-center">
                    <div className="flex items-baseline justify-between gap-2 min-w-0">
                      <h3 className="font-display font-bold text-[12.5px] min-[390px]:text-[13.5px] sm:text-[15px] text-[var(--text-main)] leading-snug">
                        {exp.organization}
                      </h3>
                      <span className="text-[10.5px] min-[390px]:text-[11px] sm:text-[12px] font-medium text-[#C084FC] leading-none whitespace-nowrap shrink-0">
                        {durationText}
                      </span>
                    </div>
                    <p className="text-[11px] sm:text-[12.5px] text-[var(--text-muted)] leading-snug mt-0.5">
                      {exp.role}
                    </p>
                  </div>
                </div>

                <p className="text-[11.5px] sm:text-[12.5px] text-[var(--text-main)]/85 leading-[1.44] sm:pl-[50px]">
                  {compactDescription}
                </p>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
