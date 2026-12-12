import { ExternalLink, FolderGit2, Github, Star } from 'lucide-react';
import { motion } from 'motion/react';
import { PORTFOLIO_DATA } from '../config/portfolio';
import type { GitHubRepository } from '../hooks/useGitHubRepos';

interface GitHubSectionProps {
  repos: GitHubRepository[];
  loading: boolean;
  error: string | null;
}

export function GitHubSection({ repos, loading, error }: GitHubSectionProps) {
  const displayRepos = repos.slice(0, 6);

  return (
    <section id="github" className="py-10 sm:py-16 lg:py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto flex flex-col gap-6 sm:gap-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div className="flex flex-col gap-1">
            <span className="text-xs font-mono uppercase tracking-wider text-[#D18BFF]">
              Open Source &amp; Repositories
            </span>
            <h2 className="font-display font-bold text-2xl sm:text-3xl lg:text-4xl text-white">
              GitHub <span className="text-purple-accent">Repositories</span>
            </h2>
          </div>

          <a
            href={PORTFOLIO_DATA.owner.githubProfileUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-purple-gradient self-start sm:self-auto inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-xs sm:text-sm font-semibold text-white whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D18BFF]"
          >
            <Github className="w-4 h-4" aria-hidden="true" />
            <span>Visit @SayanKumarPatra</span>
          </a>
        </div>

        {loading ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {[0, 1, 2].map((skeleton) => (
              <div
                key={skeleton}
                className="glass-card rounded-2xl p-5 flex flex-col gap-3 animate-pulse"
              >
                <div className="h-4 w-2/3 rounded bg-white/10" />
                <div className="h-3 w-full rounded bg-white/10" />
                <div className="h-3 w-4/5 rounded bg-white/10" />
              </div>
            ))}
          </div>
        ) : displayRepos.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5">
            {displayRepos.map((repo, index) => (
              <motion.a
                key={repo.id}
                href={repo.html_url}
                target="_blank"
                rel="noopener noreferrer"
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-40px' }}
                transition={{ duration: 0.28, delay: index * 0.04, ease: [0.16, 1, 0.3, 1] }}
                className="glass-card-interactive group rounded-2xl p-5 flex flex-col justify-between gap-4 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D18BFF]"
              >
                <div className="flex flex-col gap-2">
                  <div className="flex items-start justify-between gap-2">
                    <div className="flex items-center gap-2 min-w-0">
                      <FolderGit2 className="w-4 h-4 text-[#D18BFF] shrink-0" aria-hidden="true" />
                      <h3 className="font-display font-semibold text-base text-white group-hover:text-[#D18BFF] transition-colors truncate">
                        {repo.name}
                      </h3>
                    </div>
                    <ExternalLink
                      className="w-4 h-4 text-[#C9C5E8] group-hover:text-white shrink-0"
                      aria-hidden="true"
                    />
                  </div>

                  <p className="text-xs sm:text-sm text-[#C9C5E8] leading-relaxed line-clamp-2">
                    {repo.description || 'Public project repository on GitHub.'}
                  </p>
                </div>

                <div className="flex items-center justify-between gap-3 pt-3 border-t border-[#B44CFF]/20 text-xs font-mono text-[#C9C5E8]">
                  <span>{repo.language || 'Web'}</span>
                  <span className="inline-flex items-center gap-1 tabular-nums">
                    <Star className="w-3.5 h-3.5 text-[#D18BFF]" aria-hidden="true" />
                    {repo.stargazers_count}
                  </span>
                </div>
              </motion.a>
            ))}
          </div>
        ) : (
          <div className="glass-card rounded-2xl p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="flex flex-col gap-1">
              <p className="font-display font-semibold text-base text-white">
                Explore Code on GitHub
              </p>
              <p className="text-xs sm:text-sm text-[#C9C5E8]">
                {error ||
                  'Browse public repositories, commit history, and source code directly on github.com/SayanKumarPatra.'}
              </p>
            </div>
            <a
              href={PORTFOLIO_DATA.owner.portfolioRepoUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#090923]/75 border border-[#B44CFF]/35 text-xs sm:text-sm font-semibold text-white hover:border-[#D18BFF] transition-colors whitespace-nowrap shrink-0"
            >
              <FolderGit2 className="w-4 h-4 text-[#D18BFF]" aria-hidden="true" />
              <span>Portfolio-Website Repo</span>
            </a>
          </div>
        )}
      </div>
    </section>
  );
}
