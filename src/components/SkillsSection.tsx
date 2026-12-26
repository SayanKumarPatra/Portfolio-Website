import {
  Award,
  Lightbulb,
  Megaphone,
  MessageSquare,
  Mic,
  Users,
} from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { useState } from 'react';
import { PORTFOLIO_DATA } from '../config/portfolio';
import { useLanguage } from '../context/LanguageContext';
import { EXTRA_LABELS } from '../i18n/extraLabels';
import { TechBrandIcon } from './TechBrandIcon';

type SkillTabId = 'web' | 'programming' | 'tools' | 'others';

const SKILL_TAB_GROUPS: Record<Exclude<SkillTabId, 'others'>, ReadonlySet<string>> = {
  web: new Set(['html', 'css', 'react', 'tailwind']),
  programming: new Set(['javascript', 'typescript']),
  tools: new Set(['git', 'github', 'firebase', 'vercel', 'vscode']),
};

function ProSkillIcon({
  icon,
}: {
  icon: 'megaphone' | 'message' | 'users' | 'award' | 'mic' | 'lightbulb';
}) {
  const cls = 'w-4 h-4 text-[#C084FC] shrink-0';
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
  const { language, t } = useLanguage();
  const tabLabels = EXTRA_LABELS[language].skillTabs;
  const [activeTab, setActiveTab] = useState<SkillTabId>('web');

  const tabs: Array<{ id: SkillTabId; label: string }> = [
    { id: 'web', label: tabLabels.web },
    { id: 'programming', label: tabLabels.programming },
    { id: 'tools', label: tabLabels.tools },
    { id: 'others', label: tabLabels.others },
  ];

  const activeTechSkills =
    activeTab === 'others'
      ? []
      : PORTFOLIO_DATA.technicalSkills.filter((skill) =>
          SKILL_TAB_GROUPS[activeTab].has(skill.iconKey)
        );

  return (
    <section
      id="skills"
      className="pt-2 pb-4 sm:pt-3 sm:pb-5 px-4 sm:px-6 lg:px-8"
    >
      <div className="max-w-5xl mx-auto flex flex-col gap-2.5 sm:gap-3">
        <h2 className="font-display font-bold text-xl sm:text-2xl lg:text-3xl text-[var(--text-main)] text-left leading-tight">
          {t.skills.titlePrefix}{' '}
          <span className="text-purple-accent">{t.skills.titleAccent}</span>
        </h2>

        {/* Compact inline category tab bar: Web | Programming | Tools | Others */}
        <div
          role="tablist"
          aria-label="Skill categories"
          className="flex items-center gap-4 sm:gap-6 border-b border-purple-300/18 overflow-x-auto no-scrollbar"
        >
          {tabs.map((tab) => {
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setActiveTab(tab.id)}
                className={`relative pb-2 text-xs sm:text-sm font-semibold whitespace-nowrap transition-colors cursor-pointer focus-visible:outline-none focus-visible:text-white ${
                  isActive
                    ? 'text-white'
                    : 'text-[var(--text-muted)] hover:text-white/90'
                }`}
              >
                {tab.label}
                {isActive && (
                  <motion.span
                    layoutId="activeSkillTabLine"
                    transition={{ type: 'spring', stiffness: 450, damping: 34 }}
                    className="absolute inset-x-0 -bottom-px h-[2px] rounded-full bg-gradient-to-r from-[#A855F7] to-[#60A5FA]"
                  />
                )}
              </button>
            );
          })}
        </div>

        {/* Compact skill items with small crisp icons for the selected category */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab}
            initial={{ opacity: 0, y: 5 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -4 }}
            transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
            role="tabpanel"
            className="flex flex-wrap gap-2 sm:gap-2.5 pt-0.5"
          >
            {activeTab === 'others'
              ? t.skills.professionalItems.map((skill) => (
                  <div
                    key={skill.name}
                    title={skill.detail}
                    className="inline-flex items-center gap-2 rounded-xl border border-white/10 bg-white/[0.03] hover:border-purple-400/45 hover:bg-white/[0.06] px-3 py-1.5 sm:px-3.5 sm:py-2 transition-colors"
                  >
                    <ProSkillIcon icon={skill.icon} />
                    <span className="text-xs sm:text-[13px] font-medium text-white whitespace-nowrap">
                      {skill.name}
                    </span>
                  </div>
                ))
              : activeTechSkills.map((skill) => (
                  <div
                    key={skill.name}
                    className="inline-flex items-center gap-2 rounded-xl border border-white/10 bg-white/[0.03] hover:border-purple-400/45 hover:bg-white/[0.06] px-3 py-1.5 sm:px-3.5 sm:py-2 transition-colors"
                  >
                    <TechBrandIcon
                      name={skill.iconKey}
                      className="w-4 h-4 sm:w-[18px] sm:h-[18px] shrink-0"
                    />
                    <span className="text-xs sm:text-[13px] font-medium text-white whitespace-nowrap">
                      {skill.name}
                    </span>
                  </div>
                ))}
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
}
