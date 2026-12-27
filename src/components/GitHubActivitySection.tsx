import { ExternalLink, Star, UserPlus, Users } from 'lucide-react';
import { motion, useReducedMotion } from 'motion/react';
import { Fragment, useEffect, useMemo, useState } from 'react';
import { PORTFOLIO_DATA } from '../config/portfolio';
import type { GitHubRepository } from '../hooks/useGitHubRepos';
import { useGitHubStats } from '../hooks/useGitHubStats';
import { useLanguage } from '../context/LanguageContext';
import { EXTRA_LABELS } from '../i18n/extraLabels';

interface GitHubActivitySectionProps {
  repos: GitHubRepository[];
  loadingRepos: boolean;
}

const HEATMAP_BG: Record<0 | 1 | 2 | 3 | 4, string> = {
  0: 'bg-[#161B22]',
  1: 'bg-[#0E4429]',
  2: 'bg-[#006D32]',
  3: 'bg-[#26A641]',
  4: 'bg-[#39D353]',
};

const COMPACT_STAT_LABELS = {
  en: {
    repos: 'Repos',
    public: 'Public',
    private: 'Private',
    contributions: 'Contributions',
    contributionsUnit: 'contributions',
    less: 'Less',
    more: 'More',
  },
  bn: {
    repos: 'রিপো',
    public: 'পাবলিক',
    private: 'প্রাইভেট',
    contributions: 'কন্ট্রিবিউশন',
    contributionsUnit: 'কন্ট্রিবিউশন',
    less: 'কম',
    more: 'বেশি',
  },
  hi: {
    repos: 'रिपो',
    public: 'पब्लिक',
    private: 'प्राइवेट',
    contributions: 'योगदान',
    contributionsUnit: 'योगदान',
    less: 'कम',
    more: 'अधिक',
  },
} as const;

const LEGEND_LEVELS: readonly (0 | 1 | 2 | 3 | 4)[] = [0, 1, 2, 3, 4];

function GitHubMark({ className = 'w-6 h-6' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      className={className}
      fill="currentColor"
      aria-hidden="true"
    >
      <path d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12" />
    </svg>
  );
}

export function GitHubActivitySection({ repos, loadingRepos }: GitHubActivitySectionProps) {
  const { language } = useLanguage();
  const labels = EXTRA_LABELS[language].githubActivity;
  const compact = COMPACT_STAT_LABELS[language];
  const prefersReducedMotion = useReducedMotion();
  const { stats, loading, error } = useGitHubStats();
  const [isMobile, setIsMobile] = useState(() =>
    typeof window !== 'undefined' ? window.innerWidth < 640 : true
  );

  useEffect(() => {
    const mq = window.matchMedia('(max-width: 639px)');
    const sync = () => setIsMobile(mq.matches);
    sync();
    mq.addEventListener('change', sync);
    return () => mq.removeEventListener('change', sync);
  }, []);

  const fallbackStars = useMemo(
    () => repos.reduce((sum, r) => sum + (r.stargazers_count || 0), 0),
    [repos]
  );

  // Live API values only — never hardcoded or fabricated
  const publicRepos = stats?.publicRepos ?? (repos.length > 0 ? repos.length : null);
  const privateRepos =
    stats?.privateRepos ??
    (typeof PORTFOLIO_DATA.owner.privateReposCount === 'number'
      ? PORTFOLIO_DATA.owner.privateReposCount
      : null);
  const totalRepos =
    stats?.totalRepos ??
    (publicRepos !== null && privateRepos !== null ? publicRepos + privateRepos : null);
  const totalContributions = stats?.totalContributions ?? null;
  const followers = stats?.followers ?? null;
  const following = stats?.following ?? null;
  const totalStars = stats?.totalStars ?? (repos.length > 0 ? fallbackStars : null);

  const rawPrimaryMetrics: { key: string; label: string; value: number | null }[] = [
    { key: 'repos', label: compact.repos, value: totalRepos },
    { key: 'public', label: compact.public, value: publicRepos },
    { key: 'private', label: compact.private, value: privateRepos },
    { key: 'contributions', label: compact.contributions, value: totalContributions },
  ];
  const primaryMetrics = rawPrimaryMetrics.filter(
    (m): m is { key: string; label: string; value: number } => m.value !== null
  );

  const rawSocialMetrics: {
    key: string;
    icon: typeof Users;
    label: string;
    value: number | null;
  }[] = [
    { key: 'followers', icon: Users, label: labels.followers, value: followers },
    { key: 'stars', icon: Star, label: labels.totalStars, value: totalStars },
    { key: 'following', icon: UserPlus, label: labels.following, value: following },
  ];
  const socialMetrics = rawSocialMetrics.filter(
    (m): m is { key: string; icon: typeof Users; label: string; value: number } =>
      m.value !== null
  );

  const allWeeks = stats?.contributionWeeks ?? [];
  const displayedWeeks = isMobile ? allWeeks.slice(-38) : allWeeks;
  const hasRealCalendar = displayedWeeks.length > 0;

  const gridColsClass =
    primaryMetrics.length >= 4
      ? 'grid-cols-[0.85fr_0.85fr_0.85fr_1.35fr] sm:grid-cols-4'
      : primaryMetrics.length === 3
        ? 'grid-cols-3'
        : primaryMetrics.length === 2
          ? 'grid-cols-2'
          : 'grid-cols-1';

  return (
    <section id="github" className="pt-1.5 pb-2.5 sm:pt-3 sm:pb-3.5 px-4 sm:px-6 lg:px-8">
      <div className="max-w-5xl mx-auto flex flex-col">
        {/* 1. Heading: White GitHub Mark | Thin Vertical Divider | GitHub (white) Activity (#3FB950) + ExternalLink (#3FB950) */}
        <div className="flex items-center gap-2.5 pb-1.5 sm:pb-2">
          <GitHubMark className="w-[20px] h-[20px] sm:w-[24px] sm:h-[24px] text-white shrink-0" />
          <span
            aria-hidden="true"
            className="w-px h-4.5 sm:h-5.5 bg-white/25 shrink-0"
          />
          <h2 className="font-display font-bold text-[17px] min-[380px]:text-[18.5px] sm:text-[21px] lg:text-[23px] leading-none tracking-tight whitespace-nowrap flex items-center gap-1.5">
            <span>
              <span className="text-white">{labels.titlePrefix}</span>{' '}
              <span className="text-[#3FB950]">{labels.titleAccent}</span>
            </span>
            <a
              href={PORTFOLIO_DATA.owner.githubProfileUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={labels.viewProfile}
              title={labels.viewProfile}
              className="inline-flex items-center justify-center text-[#3FB950] hover:text-[#56d364] active:opacity-70 transition-colors rounded focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3FB950]"
            >
              <ExternalLink className="w-[14px] h-[14px] sm:w-[16px] sm:h-[16px] shrink-0" aria-hidden="true" />
            </a>
          </h2>
        </div>

        {(loading || loadingRepos) && publicRepos === null ? (
          <p className="py-2 text-xs text-[var(--text-muted)] border-y border-white/12">
            {labels.loading}
          </p>
        ) : error && publicRepos === null ? (
          <p className="py-2 text-xs text-[var(--text-muted)] border-y border-white/12">
            {labels.fallbackNote}
          </p>
        ) : (
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: prefersReducedMotion ? 0 : 0.25 }}
            className="flex flex-col"
          >
            {/* 2. Primary Statistics — Single Horizontal Row with thin vertical dividers */}
            {primaryMetrics.length > 0 && (
              <dl className={`grid ${gridColsClass} border-t border-white/12 py-1.5 sm:py-2`}>
                {primaryMetrics.map((metric, idx) => (
                  <div
                    key={metric.key}
                    className={`min-w-0 flex flex-col justify-center gap-0.5 ${
                      idx > 0
                        ? 'pl-2 min-[390px]:pl-2.5 sm:pl-4 border-l border-white/15'
                        : 'pr-1.5'
                    } ${idx < primaryMetrics.length - 1 ? 'pr-1.5' : ''}`}
                  >
                    <dd className="font-display font-bold text-[16px] min-[380px]:text-[18px] sm:text-[21px] text-white leading-none tabular-nums">
                      {metric.value}
                    </dd>
                    <dt className="text-[9.5px] min-[380px]:text-[10.5px] sm:text-[11.5px] font-medium text-[#C2C0DC] leading-tight truncate">
                      {metric.label}
                    </dt>
                  </div>
                ))}
              </dl>
            )}

            {/* 3. Social Statistics — Followers · Stars · Following on one horizontal row */}
            {socialMetrics.length > 0 && (
              <div className="flex items-center justify-between sm:justify-start sm:gap-5 border-y border-white/12 py-1 sm:py-1.5">
                {socialMetrics.map((item, idx) => {
                  const Icon = item.icon;
                  return (
                    <Fragment key={item.key}>
                      {idx > 0 && (
                        <span
                          aria-hidden="true"
                          className="text-white/40 text-[9px] leading-none shrink-0"
                        >
                          •
                        </span>
                      )}
                      <span className="inline-flex items-center gap-1 sm:gap-1.5 text-[10px] min-[380px]:text-[10.5px] sm:text-[12px] whitespace-nowrap min-w-0">
                        <Icon
                          className="w-3 h-3 sm:w-3.5 sm:h-3.5 text-[#3FB950] shrink-0"
                          aria-hidden="true"
                        />
                        <span className="text-[#C2C0DC]">{item.label}:</span>
                        <strong className="font-semibold text-white tabular-nums">
                          {item.value}
                        </strong>
                      </span>
                    </Fragment>
                  );
                })}
              </div>
            )}

            {/* 4. Contribution Graph — GitHub Dark Mode Green Heatmap */}
            {hasRealCalendar && (
              <div className="flex flex-col gap-1.5 pt-1.5 sm:pt-2 pb-1.5 sm:pb-2 border-b border-white/12">
                <div className="flex items-center justify-between gap-2">
                  <span className="font-display font-semibold text-[11.5px] sm:text-[12.5px] text-white leading-none">
                    {labels.contributionGraph}
                  </span>
                  {totalContributions !== null && (
                    <span className="text-[10.5px] sm:text-[11.5px] text-[#C2C0DC] leading-none tabular-nums whitespace-nowrap">
                      {totalContributions} {compact.contributionsUnit}
                    </span>
                  )}
                </div>

                {/* Responsive grid: 38 recent weeks full-width on mobile (compact height, zero overflow), full year on tablet/desktop */}
                <div
                  role="img"
                  aria-label={labels.contributionGraph}
                  className="w-full grid gap-[2px] sm:gap-[2.5px] sm:max-w-[760px]"
                  style={{
                    gridTemplateColumns: `repeat(${displayedWeeks.length}, minmax(0, 1fr))`,
                  }}
                >
                  {displayedWeeks.map((week, wIdx) => (
                    <div key={wIdx} className="flex flex-col gap-[2px] sm:gap-[2.5px] min-w-0">
                      {week.map((day) => (
                        <span
                          key={day.date}
                          title={`${day.date}: ${day.count}`}
                          className={`block w-full aspect-square rounded-[1.5px] sm:rounded-[2px] ${HEATMAP_BG[day.level]}`}
                        />
                      ))}
                    </div>
                  ))}
                </div>

                {/* Legend: Less -> 5 GitHub Dark Mode Green squares -> More */}
                <div className="flex items-center gap-1.5 text-[9.5px] sm:text-[10.5px] text-[#C2C0DC] leading-none">
                  <span>{compact.less}</span>
                  <div className="flex items-center gap-[2px]" aria-hidden="true">
                    {LEGEND_LEVELS.map((level) => (
                      <span
                        key={level}
                        className={`w-[8px] h-[8px] sm:w-[9px] sm:h-[9px] rounded-[1.5px] ${HEATMAP_BG[level]}`}
                      />
                    ))}
                  </div>
                  <span>{compact.more}</span>
                </div>
              </div>
            )}
          </motion.div>
        )}
      </div>
    </section>
  );
}
