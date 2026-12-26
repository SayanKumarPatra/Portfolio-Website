import {
  BookMarked,
  Calendar,
  ExternalLink,
  FolderGit2,
  Lock,
  Star,
  UserPlus,
  Users,
} from 'lucide-react';
import { motion, useReducedMotion } from 'motion/react';
import { useMemo } from 'react';
import { PORTFOLIO_DATA } from '../config/portfolio';
import type { GitHubRepository } from '../hooks/useGitHubRepos';
import { useGitHubStats } from '../hooks/useGitHubStats';
import { useLanguage } from '../context/LanguageContext';
import { EXTRA_LABELS } from '../i18n/extraLabels';
import { LeftSectionHeading } from './SketchAccents';

interface GitHubActivitySectionProps {
  repos: GitHubRepository[];
  loadingRepos: boolean;
}

const HEATMAP_COLORS: Record<0 | 1 | 2 | 3 | 4, string> = {
  0: 'bg-white/[0.06]',
  1: 'bg-[#4C1D95]/85',
  2: 'bg-[#6D28D9]',
  3: 'bg-[#9333EA]',
  4: 'bg-[#C084FC]',
};

export function GitHubActivitySection({ repos, loadingRepos }: GitHubActivitySectionProps) {
  const { language } = useLanguage();
  const labels = EXTRA_LABELS[language].githubActivity;
  const prefersReducedMotion = useReducedMotion();
  const { stats, loading, error } = useGitHubStats();

  const fallbackStars = useMemo(
    () => repos.reduce((sum, r) => sum + (r.stargazers_count || 0), 0),
    [repos]
  );

  // Separate real counts cleanly — NEVER conflate private repo count with private contributions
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

  const primaryMetrics = [
    { icon: FolderGit2, label: labels.totalRepos, value: totalRepos },
    { icon: BookMarked, label: labels.publicRepos, value: publicRepos },
    { icon: Lock, label: labels.privateRepos, value: privateRepos },
    { icon: Calendar, label: labels.totalContributions, value: totalContributions },
  ].filter((m) => m.value !== null);

  const secondaryMetrics = [
    { icon: Users, label: labels.followers, value: followers },
    { icon: Star, label: labels.totalStars, value: totalStars },
    { icon: UserPlus, label: labels.following, value: following },
  ].filter((m) => m.value !== null);

  const contributionWeeks = stats?.contributionWeeks ?? [];
  // Keep compact mobile-friendly recent 26 weeks on narrow viewports while full year scrolls smoothly
  const hasRealCalendar = contributionWeeks.length > 0;

  return (
    <section id="github" className="py-3 sm:py-4 px-4 sm:px-6 lg:px-8">
      <div className="max-w-5xl mx-auto flex flex-col gap-3">
        <LeftSectionHeading
          prefix={labels.titlePrefix}
          accent={labels.titleAccent}
          rightSlot={
            <a
              href={PORTFOLIO_DATA.owner.githubProfileUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="min-h-[44px] inline-flex items-center gap-1 text-[11px] sm:text-xs font-semibold text-[#C084FC] hover:text-[#D8B4FE] whitespace-nowrap shrink-0"
            >
              <span>@{PORTFOLIO_DATA.owner.githubUsername}</span>
              <ExternalLink className="w-3 h-3 shrink-0" aria-hidden="true" />
            </a>
          }
        />

        {(loading || loadingRepos) && publicRepos === null ? (
          <p className="py-3 text-xs sm:text-[13px] text-[var(--text-muted)] border-y border-white/10">
            {labels.loading}
          </p>
        ) : error && publicRepos === null ? (
          <p className="py-3 text-xs sm:text-[13px] text-[var(--text-muted)] border-y border-white/10">
            {labels.fallbackNote}
          </p>
        ) : (
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: prefersReducedMotion ? 0 : 0.28 }}
            className="flex flex-col gap-2.5"
          >
            {/* Compact Inline Primary Stats — Zero cards, only real non-null metrics */}
            {primaryMetrics.length > 0 && (
              <dl
                className={`grid border-y border-white/10 divide-y sm:divide-y-0 divide-white/10 ${
                  primaryMetrics.length >= 4
                    ? 'grid-cols-2 sm:grid-cols-4'
                    : primaryMetrics.length === 3
                      ? 'grid-cols-3'
                      : primaryMetrics.length === 2
                        ? 'grid-cols-2'
                        : 'grid-cols-1'
                }`}
              >
                {primaryMetrics.map((metric, idx) => {
                  const IconComponent = metric.icon;
                  const borderClass =
                    primaryMetrics.length >= 4
                      ? idx % 2 === 1
                        ? 'pl-3 border-l border-white/10'
                        : 'pr-3'
                      : idx > 0
                        ? 'pl-3 border-l border-white/10'
                        : '';
                  const smBorderClass =
                    idx > 0 ? 'sm:pl-4 sm:border-l sm:border-white/10' : 'sm:pl-0';
                  return (
                    <div
                      key={metric.label}
                      className={`py-2.5 flex flex-col gap-0.5 ${borderClass} ${smBorderClass}`}
                    >
                      <dt className="inline-flex items-center gap-1.5 text-[11px] font-medium text-[var(--text-muted)]">
                        <IconComponent className="w-3.5 h-3.5 text-[#C084FC] shrink-0" aria-hidden="true" />
                        <span className="truncate">{metric.label}</span>
                      </dt>
                      <dd className="font-display font-bold text-[18px] sm:text-xl text-white tabular-nums leading-tight">
                        {metric.value}
                      </dd>
                    </div>
                  );
                })}
              </dl>
            )}

            {/* Compact Secondary Inline Row (Followers · Stars · Following) */}
            {secondaryMetrics.length > 0 && (
              <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-[12px] text-[var(--text-muted)]">
                {secondaryMetrics.map((m) => {
                  const IconComponent = m.icon;
                  return (
                    <span key={m.label} className="inline-flex items-center gap-1.5">
                      <IconComponent className="w-3.5 h-3.5 text-[#C084FC] shrink-0" aria-hidden="true" />
                      <span>{m.label}:</span>
                      <strong className="text-white font-semibold tabular-nums">{m.value}</strong>
                    </span>
                  );
                })}
              </div>
            )}

            {/* Authenticated Contribution Graph (only renders real data, never fabricated) */}
            {hasRealCalendar && (
              <div className="flex flex-col gap-1.5 pt-1 border-t border-white/10">
                <div className="flex items-center justify-between gap-2 text-[11px] text-[var(--text-muted)]">
                  <span className="font-medium text-white/90">{labels.contributionGraph}</span>
                  {totalContributions !== null && (
                    <span className="tabular-nums">
                      {totalContributions} {labels.totalContributions.toLowerCase()}
                    </span>
                  )}
                </div>
                <div className="overflow-x-auto no-scrollbar pb-1">
                  <div className="inline-flex gap-[3px]" role="img" aria-label={labels.contributionGraph}>
                    {contributionWeeks.map((week, wIdx) => (
                      <div key={wIdx} className="flex flex-col gap-[3px]">
                        {week.map((day) => (
                          <span
                            key={day.date}
                            title={`${day.date}: ${day.count}`}
                            className={`w-[10px] h-[10px] rounded-[2px] ${HEATMAP_COLORS[day.level]}`}
                          />
                        ))}
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}
          </motion.div>
        )}
      </div>
    </section>
  );
}
