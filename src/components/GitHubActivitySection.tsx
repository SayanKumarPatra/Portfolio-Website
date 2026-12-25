import {
  Activity,
  BookMarked,
  ExternalLink,
  GitCommitHorizontal,
  Github,
  Star,
  UserPlus,
  Users,
} from 'lucide-react';
import { motion } from 'motion/react';
import { useMemo } from 'react';
import { PORTFOLIO_DATA } from '../config/portfolio';
import { useLanguage } from '../context/LanguageContext';
import { useGitHubActivity, type GitHubEvent } from '../hooks/useGitHubActivity';
import type { GitHubRepository } from '../hooks/useGitHubRepos';
import { EXTRA_LABELS } from '../i18n/extraLabels';
import { SectionHeading } from './SketchAccents';

interface GitHubActivitySectionProps {
  repos: GitHubRepository[];
  loadingRepos: boolean;
}

const LANGUAGE_COLORS: Record<string, string> = {
  TypeScript: '#3178C6',
  JavaScript: '#F7DF1E',
  HTML: '#E34F26',
  CSS: '#38BDF8',
  Python: '#3776AB',
  Java: '#E76F00',
  Dart: '#0175C2',
  Kotlin: '#A97BFF',
};

function formatRelativeDate(isoDate: string): string {
  const date = new Date(isoDate);
  if (Number.isNaN(date.getTime())) return '';
  return date.toLocaleDateString(undefined, { month: 'short', day: 'numeric', year: 'numeric' });
}

export function GitHubActivitySection({ repos, loadingRepos }: GitHubActivitySectionProps) {
  const { language } = useLanguage();
  const labels = EXTRA_LABELS[language].githubActivity;
  const { profile, events, loading, error } = useGitHubActivity();

  const totalStars = useMemo(
    () => repos.reduce((sum, repo) => sum + (repo.stargazers_count || 0), 0),
    [repos]
  );

  const languageStats = useMemo(() => {
    const counts = new Map<string, number>();
    for (const repo of repos) {
      if (!repo.language) continue;
      counts.set(repo.language, (counts.get(repo.language) ?? 0) + 1);
    }
    const total = Array.from(counts.values()).reduce((a, b) => a + b, 0);
    if (total === 0) return [];
    return Array.from(counts.entries())
      .sort((a, b) => b[1] - a[1])
      .slice(0, 6)
      .map(([name, count]) => ({
        name,
        count,
        pct: Math.round((count / total) * 100),
        color: LANGUAGE_COLORS[name] ?? '#A855F7',
      }));
  }, [repos]);

  const describeEvent = (event: GitHubEvent): string => {
    if (event.type === 'PushEvent') return labels.pushedTo;
    if (event.type === 'CreateEvent') return labels.createdIn;
    if (event.type === 'WatchEvent') return labels.starredRepo;
    return labels.updatedRepo;
  };

  const statItems = profile
    ? [
        { icon: BookMarked, label: labels.publicRepos, value: profile.public_repos },
        { icon: Users, label: labels.followers, value: profile.followers },
        { icon: Star, label: labels.totalStars, value: totalStars },
        { icon: UserPlus, label: labels.following, value: profile.following },
      ]
    : repos.length > 0
      ? [
          { icon: BookMarked, label: labels.publicRepos, value: repos.length },
          { icon: Star, label: labels.totalStars, value: totalStars },
        ]
      : [];

  return (
    <section id="github" className="py-4 sm:py-5 lg:py-6 px-4 sm:px-6 lg:px-8">
      <div className="max-w-5xl mx-auto flex flex-col gap-3.5 sm:gap-4 lg:gap-5">
        <SectionHeading
          prefix={labels.titlePrefix}
          accent={labels.titleAccent}
          subtitle={labels.subtitle}
        />

        {(loading || loadingRepos) && statItems.length === 0 ? (
          <div className="glass-card rounded-2xl p-6 text-center text-sm text-[var(--text-muted)]">
            {labels.loading}
          </div>
        ) : statItems.length === 0 && error ? (
          <div className="glass-card rounded-2xl p-6 flex flex-col items-center text-center gap-3">
            <Github className="w-7 h-7 text-[var(--accent-text)]" aria-hidden="true" />
            <p className="text-sm text-[var(--text-muted)] max-w-md">{labels.fallbackNote}</p>
            <a
              href={PORTFOLIO_DATA.owner.githubProfileUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-primary text-xs sm:text-sm"
            >
              <Github className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>{labels.viewProfile}</span>
              <ExternalLink className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
            </a>
          </div>
        ) : (
          <div className="flex flex-col gap-3.5">
            {/* Real Live GitHub Profile Stats Row */}
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ duration: 0.3 }}
              className={`glass-card rounded-2xl grid ${
                statItems.length === 4 ? 'grid-cols-2 sm:grid-cols-4' : 'grid-cols-2'
              } divide-x divide-y sm:divide-y-0 divide-[var(--border-subtle)] overflow-hidden`}
            >
              {statItems.map((stat) => {
                const IconComponent = stat.icon;
                return (
                  <div
                    key={stat.label}
                    className="px-3 py-3 sm:py-4 flex flex-col items-center justify-center text-center gap-0.5"
                  >
                    <IconComponent
                      className="w-4 h-4 text-[var(--accent-text)] mb-0.5"
                      aria-hidden="true"
                    />
                    <span className="font-display font-bold text-xl sm:text-2xl text-white tabular-nums leading-tight">
                      {stat.value}
                    </span>
                    <span className="text-[11px] sm:text-xs font-medium text-[var(--text-muted)]">
                      {stat.label}
                    </span>
                  </div>
                );
              })}
            </motion.div>

            {/* Languages & Recent Activity Grid */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-3.5 sm:gap-4">
              {languageStats.length > 0 && (
                <div className="lg:col-span-5 glass-card rounded-2xl p-4 flex flex-col gap-3">
                  <div className="flex items-center justify-between gap-2 pb-2 border-b border-[var(--border-subtle)]">
                    <h3 className="font-display font-bold text-base text-white">
                      {labels.topLanguages}
                    </h3>
                    <span className="text-[11px] font-mono text-[var(--accent-text)]">
                      @{PORTFOLIO_DATA.owner.githubUsername}
                    </span>
                  </div>

                  {/* Proportional Language Bar */}
                  <div
                    className="w-full h-2.5 rounded-full overflow-hidden flex bg-white/10"
                    role="img"
                    aria-label={languageStats.map((l) => `${l.name} ${l.pct}%`).join(', ')}
                  >
                    {languageStats.map((lang) => (
                      <div
                        key={lang.name}
                        style={{ width: `${Math.max(lang.pct, 4)}%`, backgroundColor: lang.color }}
                        className="h-full"
                      />
                    ))}
                  </div>

                  <div className="grid grid-cols-2 gap-x-3 gap-y-2 pt-0.5">
                    {languageStats.map((lang) => (
                      <div
                        key={lang.name}
                        className="flex items-center justify-between gap-2 text-xs"
                      >
                        <span className="inline-flex items-center gap-1.5 text-[var(--text-main)] min-w-0">
                          <span
                            className="w-2.5 h-2.5 rounded-full shrink-0"
                            style={{ backgroundColor: lang.color }}
                            aria-hidden="true"
                          />
                          <span className="truncate">{lang.name}</span>
                        </span>
                        <span className="font-mono text-[11px] text-[var(--text-muted)] tabular-nums">
                          {lang.pct}%
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              <div
                className={`${
                  languageStats.length > 0 ? 'lg:col-span-7' : 'lg:col-span-12'
                } glass-card rounded-2xl p-4 flex flex-col gap-3`}
              >
                <div className="flex items-center justify-between gap-2 pb-2 border-b border-[var(--border-subtle)]">
                  <div className="inline-flex items-center gap-2">
                    <Activity className="w-4 h-4 text-[var(--accent-text)]" aria-hidden="true" />
                    <h3 className="font-display font-bold text-base text-white">
                      {labels.recentActivity}
                    </h3>
                  </div>
                  <a
                    href={PORTFOLIO_DATA.owner.githubProfileUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-xs font-semibold text-[var(--accent-text)] hover:opacity-80 transition-opacity"
                  >
                    <span>{labels.viewProfile}</span>
                    <ExternalLink className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                  </a>
                </div>

                {events.length > 0 ? (
                  <ul className="flex flex-col divide-y divide-[var(--border-subtle)]">
                    {events.slice(0, 5).map((event) => {
                      const shortRepo = event.repo.name.includes('/')
                        ? event.repo.name.split('/')[1]
                        : event.repo.name;
                      const commitMsg = event.payload?.commits?.[0]?.message;
                      return (
                        <li
                          key={event.id}
                          className="py-2 first:pt-0 last:pb-0 flex items-start justify-between gap-3"
                        >
                          <div className="flex items-start gap-2.5 min-w-0">
                            <GitCommitHorizontal
                              className="w-4 h-4 text-[var(--accent-text)] shrink-0 mt-0.5"
                              aria-hidden="true"
                            />
                            <div className="min-w-0">
                              <p className="text-xs sm:text-sm text-[var(--text-main)] truncate">
                                <span className="text-[var(--text-muted)]">
                                  {describeEvent(event)}{' '}
                                </span>
                                <a
                                  href={`https://github.com/${event.repo.name}`}
                                  target="_blank"
                                  rel="noopener noreferrer"
                                  className="font-semibold hover:text-[var(--accent-text)] transition-colors"
                                >
                                  {shortRepo}
                                </a>
                              </p>
                              {commitMsg && (
                                <p className="text-[11px] text-[var(--text-subtle)] truncate">
                                  {commitMsg}
                                </p>
                              )}
                            </div>
                          </div>
                          <span className="text-[10.5px] font-mono text-[var(--text-subtle)] whitespace-nowrap shrink-0">
                            {formatRelativeDate(event.created_at)}
                          </span>
                        </li>
                      );
                    })}
                  </ul>
                ) : (
                  <p className="text-xs sm:text-sm text-[var(--text-muted)]">
                    {labels.noRecentEvents}
                  </p>
                )}
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
