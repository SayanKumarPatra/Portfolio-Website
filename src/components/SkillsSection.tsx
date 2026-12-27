import { Award, Megaphone, MessageSquare, Users } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { useState } from 'react';
import { useLanguage } from '../context/LanguageContext';
import { EXTRA_LABELS } from '../i18n/extraLabels';
import SpecularButton from './SpecularButton';
import { TechBrandIcon, type TechIconKey } from './TechBrandIcon';

type SkillTabId = 'programming' | 'web' | 'tools' | 'professional';

interface TechSkillEntry {
  name: string;
  iconKey: TechIconKey;
}

const PROGRAMMING_SKILLS: readonly TechSkillEntry[] = [
  { name: 'C', iconKey: 'c' },
  { name: 'C++', iconKey: 'cpp' },
  { name: 'Java', iconKey: 'java' },
  { name: 'Python', iconKey: 'python' },
  { name: 'JavaScript', iconKey: 'javascript' },
  { name: 'TypeScript', iconKey: 'typescript' },
];

const WEB_SKILLS: readonly TechSkillEntry[] = [
  { name: 'HTML5', iconKey: 'html' },
  { name: 'CSS3', iconKey: 'css' },
  { name: 'React.js', iconKey: 'react' },
  { name: 'Next.js', iconKey: 'nextjs' },
  { name: 'Tailwind CSS', iconKey: 'tailwind' },
  { name: 'MySQL', iconKey: 'mysql' },
  { name: 'Firebase', iconKey: 'firebase' },
  { name: 'Supabase', iconKey: 'supabase' },
];

const TOOLS_SKILLS: readonly TechSkillEntry[] = [
  { name: 'Git', iconKey: 'git' },
  { name: 'GitHub', iconKey: 'github' },
  { name: 'VS Code', iconKey: 'vscode' },
  { name: 'Android Studio', iconKey: 'androidstudio' },
  { name: 'Vercel', iconKey: 'vercel' },
  { name: 'Photoshop', iconKey: 'photoshop' },
  { name: 'Canva', iconKey: 'canva' },
  { name: 'CapCut', iconKey: 'capcut' },
  { name: 'OBS Studio', iconKey: 'obs' },
  { name: 'Word', iconKey: 'msword' },
  { name: 'Excel', iconKey: 'msexcel' },
  { name: 'PowerPoint', iconKey: 'mspowerpoint' },
];

const MOBILE_SHORT_TAB_LABELS = {
  en: {
    programming: 'Programming',
    web: 'Web Dev',
    tools: 'Tools',
    professional: 'Soft Skills',
  },
  bn: {
    programming: 'প্রোগ্রামিং',
    web: 'ওয়েব',
    tools: 'টুলস',
    professional: 'প্রফেশনাল',
  },
  hi: {
    programming: 'प्रोग्रामिंग',
    web: 'वेब',
    tools: 'टूल्स',
    professional: 'प्रोफेशनल',
  },
} as const;

const PROFESSIONAL_SKILLS = [
  {
    id: 'marketing',
    label: { en: 'Marketing', bn: 'মার্কেটিং', hi: 'मार्केटिंग' },
    icon: Megaphone,
  },
  {
    id: 'leadership',
    label: { en: 'Leadership', bn: 'লিডারশিপ', hi: 'नेतृत्व' },
    icon: Award,
  },
  {
    id: 'communication',
    label: { en: 'Communication', bn: 'কমিউনিকেশন', hi: 'संचार' },
    icon: MessageSquare,
  },
  {
    id: 'team-building',
    label: { en: 'Team Building', bn: 'টিম বিল্ডিং', hi: 'टीम बिल्डिंग' },
    icon: Users,
  },
] as const;

export function SkillsSection() {
  const { language, t } = useLanguage();
  const tabLabels = EXTRA_LABELS[language].skillTabs;
  const mobileTabLabels = MOBILE_SHORT_TAB_LABELS[language];
  const [activeTab, setActiveTab] = useState<SkillTabId>('programming');

  const tabs: Array<{ id: SkillTabId; label: string; mobileLabel: string }> = [
    {
      id: 'programming',
      label: tabLabels.programming,
      mobileLabel: mobileTabLabels.programming,
    },
    { id: 'web', label: tabLabels.web, mobileLabel: mobileTabLabels.web },
    { id: 'tools', label: tabLabels.tools, mobileLabel: mobileTabLabels.tools },
    {
      id: 'professional',
      label: tabLabels.professional,
      mobileLabel: mobileTabLabels.professional,
    },
  ];

  const activeTechSkills: readonly TechSkillEntry[] =
    activeTab === 'programming'
      ? PROGRAMMING_SKILLS
      : activeTab === 'web'
        ? WEB_SKILLS
        : activeTab === 'tools'
          ? TOOLS_SKILLS
          : [];

  return (
    <section
      id="skills"
      className="pt-2 pb-3 sm:pt-3 sm:pb-5 px-4 sm:px-6 lg:px-8"
    >
      <div className="max-w-5xl mx-auto flex flex-col gap-2.5 sm:gap-3.5">
        <h2 className="font-display font-bold text-[17px] min-[380px]:text-[18px] sm:text-xl lg:text-2xl text-[var(--text-main)] text-left leading-tight">
          {t.skills.titlePrefix}{' '}
          <span className="text-purple-accent">{t.skills.titleAccent}</span>
        </h2>

        {/* Single-line fixed SpecularButton Category Tabs (no scroll/wobble): Programming | Web Dev | Tools | Soft Skills */}
        <div
          role="tablist"
          aria-label="Skill categories"
          className="flex flex-nowrap items-center justify-start gap-1.5 sm:gap-2 overflow-visible select-none py-0.5"
        >
          {tabs.map((tab) => {
            const isActive = activeTab === tab.id;
            return (
              <SpecularButton
                key={tab.id}
                role="tab"
                aria-selected={isActive}
                size="sm"
                radius={10}
                blur={10}
                tint={isActive ? '#7C3AED' : '#FFFFFF'}
                tintOpacity={isActive ? 0.28 : 0.05}
                textColor={isActive ? '#FFFFFF' : '#CBC7EB'}
                lineColor={isActive ? '#F3E8FF' : '#C4B5FD'}
                baseColor={isActive ? '#A855F7' : '#4E4278'}
                intensity={isActive ? 1.15 : 0.85}
                idleIntensity={isActive ? 0.85 : 0.32}
                shineSize={isActive ? 16 : 10}
                shineFade={isActive ? 42 : 34}
                thickness={isActive ? 1.35 : 1.05}
                glow={isActive ? 1.1 : 0.75}
                autoAnimate={isActive}
                speed={0.42}
                followMouse={true}
                proximity={190}
                onClick={() => setActiveTab(tab.id)}
                className={`shrink-0 whitespace-nowrap !transform-none !font-semibold !py-[7px] !px-2.5 min-[390px]:!px-3 sm:!py-2 sm:!px-4 !text-[10.5px] min-[380px]:!text-[11px] min-[390px]:!text-[11.5px] sm:!text-[13px] ${
                  isActive ? '' : 'hover:text-white'
                }`}
              >
                <span className="sm:hidden">{tab.mobileLabel}</span>
                <span className="hidden sm:inline">{tab.label}</span>
              </SpecularButton>
            );
          })}
        </div>

        {/* Compact 3-column open-air skill rows with subtle static divider strictly after each icon */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab}
            initial={{ opacity: 0, y: 5 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -3 }}
            transition={{ duration: 0.16, ease: [0.16, 1, 0.3, 1] }}
            role="tabpanel"
            className="grid grid-cols-3 gap-x-2 min-[380px]:gap-x-3 sm:gap-x-6 lg:gap-x-10 gap-y-3 sm:gap-y-4 pt-1"
          >
            {activeTab === 'professional'
              ? PROFESSIONAL_SKILLS.map((skill) => {
                  const Icon = skill.icon;
                  const isCompactSingleLine =
                    skill.id === 'communication' || skill.id === 'team-building';
                  return (
                    <div
                      key={skill.id}
                      className="flex items-start gap-1.5 sm:gap-2.5 min-w-0"
                    >
                      <Icon
                        className="w-[18px] h-[18px] sm:w-5 sm:h-5 text-[#C084FC] shrink-0"
                        aria-hidden="true"
                      />
                      <div className="flex-1 min-w-0 pb-1.5 border-b border-purple-300/20">
                        <span
                          className={`block font-medium text-white leading-[1.2] ${
                            isCompactSingleLine
                              ? 'whitespace-nowrap tracking-[-0.02em] text-[9.5px] min-[385px]:text-[10.5px] sm:text-[14px]'
                              : 'text-[11.5px] min-[380px]:text-[12px] sm:text-[14px] break-words'
                          }`}
                        >
                          {skill.label[language]}
                        </span>
                      </div>
                    </div>
                  );
                })
              : activeTechSkills.map((skill) => {
                  const isCompactSingleLine = skill.iconKey === 'androidstudio';
                  return (
                    <div
                      key={skill.name}
                      className="flex items-start gap-1.5 sm:gap-2.5 min-w-0"
                    >
                      <TechBrandIcon
                        name={skill.iconKey}
                        className="w-[18px] h-[18px] sm:w-[22px] sm:h-[22px] shrink-0"
                      />
                      <div className="flex-1 min-w-0 pb-1.5 border-b border-purple-300/20">
                        <span
                          className={`block font-medium text-white leading-[1.2] ${
                            isCompactSingleLine
                              ? 'whitespace-nowrap tracking-[-0.02em] text-[9.5px] min-[385px]:text-[10.5px] sm:text-[14px]'
                              : 'text-[11px] min-[380px]:text-[11.5px] sm:text-[14px] break-words'
                          }`}
                        >
                          {skill.name}
                        </span>
                      </div>
                    </div>
                  );
                })}
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
}
