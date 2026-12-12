import {
  Download,
  ExternalLink,
  FileText,
  Github,
  GraduationCap,
  Star,
} from 'lucide-react';
import { useEffect, useState } from 'react';
import { PORTFOLIO_CONFIG } from '../config/portfolio';

interface GitHubRepo {
  id: number;
  name: string;
  description: string | null;
  html_url: string;
  language: string | null;
  stargazers_count: number;
}

export function ResumeGithubSection() {
  const [repos, setRepos] = useState<GitHubRepo[]>([]);
  const [repoLoading, setRepoLoading] = useState(false);
  const [repoError, setRepoError] = useState<string | null>(null);

  const username = PORTFOLIO_CONFIG.githubUsername.trim();
  const resumeUrl = PORTFOLIO_CONFIG.resumeUrl.trim();
  const timeline = PORTFOLIO_CONFIG.timeline;

  useEffect(() => {
    if (!username) {
      setRepos([]);
      setRepoError(null);
      return;
    }

    let cancelled = false;
    setRepoLoading(true);
    setRepoError(null);

    fetch(
      `https://api.github.com/users/${encodeURIComponent(username)}/repos?sort=updated&per_page=4`
    )
      .then(async (res) => {
        if (!res.ok) {
          throw new Error(
            res.status === 403
              ? 'GitHub API rate limit reached. Try again later.'
              : 'Unable to load GitHub repositories right now.'
          );
        }
        return (await res.json()) as GitHubRepo[];
      })
      .then((data) => {
        if (!cancelled) {
          setRepos(data);
          setRepoLoading(false);
        }
      })
      .catch((err: unknown) => {
        if (!cancelled) {
          setRepoError(
            err instanceof Error ? err.message : 'Unable to load GitHub repositories.'
          );
          setRepoLoading(false);
        }
      });

    return () => {
      cancelled = true;
    };
  }, [username]);

  return (
    <section id="resume" className="bg-dark-surface border-b border-dark-outline-variant">
      {/* Desktop Layout */}
      <div className="hidden md:grid max-w-6xl mx-auto px-gutter-xl py-section grid-cols-12 gap-gutter-xl">
        {/* GitHub Integration */}
        <div className="col-span-6 flex flex-col gap-gutter-md">
          <span className="font-mono text-mono-sm text-dark-primary">OPEN SOURCE &amp; CODE</span>
          <h2 className="font-headline text-headline-lg text-dark-on-surface">GitHub Activity</h2>
          <div className="p-gutter-lg rounded-lg bg-dark-surface-container border border-dark-outline-variant flex flex-col gap-gutter-md">
            <div className="flex items-center justify-between gap-gutter-md">
              <div className="flex items-center gap-gutter-sm">
                <Github className="w-5 h-5 text-dark-primary" aria-hidden="true" />
                <span className="font-title text-title-md text-dark-on-surface">
                  GitHub Profile &amp; Repositories
                </span>
              </div>
              <span className="px-2.5 py-1 rounded-sm bg-dark-surface-container-low border border-dark-outline-variant font-mono text-mono-sm text-dark-on-surface-variant">
                {username ? `@${username}` : 'Config Ready'}
              </span>
            </div>

            {!username ? (
              <>
                <p className="font-body text-body-md text-dark-on-surface-variant">
                  Set <span className="font-mono text-dark-primary">githubUsername</span> in the
                  centralized config to fetch public repositories with built-in rate-limit and
                  error handling (no secrets exposed in frontend code).
                </p>
                <div className="pt-gutter-xs flex items-center gap-gutter-sm">
                  <span className="font-body text-body-sm text-dark-on-surface-variant">
                    Repository links appear automatically once configured.
                  </span>
                </div>
              </>
            ) : repoLoading ? (
              <p className="font-body text-body-md text-dark-on-surface-variant">
                Loading public repositories...
              </p>
            ) : repoError ? (
              <p className="font-body text-body-md text-dark-error">{repoError}</p>
            ) : repos.length === 0 ? (
              <p className="font-body text-body-md text-dark-on-surface-variant">
                No public repositories found for @{username}.
              </p>
            ) : (
              <div className="flex flex-col gap-gutter-sm">
                {repos.map((repo) => (
                  <a
                    key={repo.id}
                    href={repo.html_url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-gutter-sm rounded bg-dark-surface-container-low border border-dark-outline-variant hover:border-dark-primary transition-colors flex items-center justify-between gap-gutter-md"
                  >
                    <div className="min-w-0">
                      <p className="font-title text-title-md text-dark-on-surface truncate">
                        {repo.name}
                      </p>
                      {repo.description && (
                        <p className="font-body text-body-sm text-dark-on-surface-variant truncate">
                          {repo.description}
                        </p>
                      )}
                    </div>
                    <div className="flex items-center gap-gutter-sm shrink-0 font-mono text-mono-sm text-dark-on-surface-variant tabular-nums">
                      {repo.language && <span>{repo.language}</span>}
                      <span className="inline-flex items-center gap-1">
                        <Star className="w-3.5 h-3.5 text-dark-primary" aria-hidden="true" />
                        {repo.stargazers_count}
                      </span>
                    </div>
                  </a>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Resume / CV Section */}
        <div className="col-span-6 flex flex-col gap-gutter-md">
          <span className="font-mono text-mono-sm text-dark-primary">CURRICULUM VITAE</span>
          <h2 className="font-headline text-headline-lg text-dark-on-surface">Resume / CV</h2>
          <div
            id="resume-container"
            className="p-gutter-lg rounded-lg bg-dark-surface-container border border-dark-outline-variant flex flex-col gap-gutter-md"
          >
            <div className="flex items-center gap-gutter-sm">
              <FileText className="w-5 h-5 text-dark-primary" aria-hidden="true" />
              <span className="font-title text-title-md text-dark-on-surface">
                PDF Resume Configuration
              </span>
            </div>

            {!resumeUrl ? (
              <p className="font-body text-body-md text-dark-on-surface-variant">
                No CV PDF is attached yet. Per portfolio rules, the{' '}
                <strong className="text-dark-on-surface">Download My CV</strong> and{' '}
                <strong className="text-dark-on-surface">View Resume</strong> buttons remain
                hidden until{' '}
                <span className="font-mono text-dark-primary">/public/cv/resume.pdf</span> is
                provided.
              </p>
            ) : (
              <>
                <p className="font-body text-body-md text-dark-on-surface-variant">
                  Download or open the latest Curriculum Vitae PDF for full project history,
                  technical background, and education.
                </p>
                <div id="resume-actions" className="flex flex-wrap items-center gap-gutter-sm">
                  <a
                    href={resumeUrl}
                    download
                    className="inline-flex items-center gap-gutter-sm px-gutter-md py-2.5 rounded bg-dark-primary-container text-dark-on-primary-container font-label text-label-lg hover:bg-violet-glow transition-colors duration-state-change"
                  >
                    <Download className="w-4 h-4" aria-hidden="true" />
                    <span>Download My CV</span>
                  </a>
                  <a
                    href={resumeUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-gutter-sm px-gutter-md py-2.5 rounded bg-dark-surface-container-low border border-dark-outline-variant text-dark-on-surface font-label text-label-lg hover:border-dark-primary transition-colors duration-state-change"
                  >
                    <ExternalLink className="w-4 h-4" aria-hidden="true" />
                    <span>View Resume</span>
                  </a>
                </div>
              </>
            )}
          </div>
        </div>

        {/* Education & Experience Timeline */}
        <div className="col-span-12 pt-gutter-md flex flex-col gap-gutter-md">
          <div className="flex flex-col gap-gutter-xs">
            <span className="font-mono text-mono-sm text-dark-primary">BACKGROUND</span>
            <h2 className="font-headline text-headline-lg text-dark-on-surface">
              Education &amp; Experience
            </h2>
          </div>

          {timeline.length === 0 ? (
            <div className="p-gutter-lg rounded-lg bg-dark-surface-container border border-dark-outline-variant flex items-center gap-gutter-md">
              <GraduationCap className="w-5 h-5 text-dark-primary shrink-0" aria-hidden="true" />
              <p className="font-body text-body-md text-dark-on-surface-variant">
                Timeline entries (degrees, institution names, academic years, internships, and
                verified experience) are rendered strictly from{' '}
                <span className="font-mono text-dark-primary">PORTFOLIO_CONFIG.timeline</span> with
                zero fabricated credentials.
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-2 gap-gutter-lg">
              {timeline.map((entry) => (
                <div
                  key={entry.id}
                  className="p-gutter-lg rounded-lg bg-dark-surface-container border border-dark-outline-variant flex flex-col gap-gutter-xs"
                >
                  <span className="font-mono text-mono-sm text-dark-primary">{entry.period}</span>
                  <h3 className="font-title text-title-md text-dark-on-surface">{entry.title}</h3>
                  <p className="font-body text-body-sm text-dark-on-surface-variant">
                    {entry.organization}
                  </p>
                  <p className="font-body text-body-sm text-dark-on-surface-variant pt-1">
                    {entry.description}
                  </p>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Mobile Layout */}
      <div className="md:hidden px-gutter-md py-section-mobile flex flex-col gap-gutter-md">
        <div className="flex flex-col gap-gutter-xs">
          <span className="font-mono text-mono-sm text-dark-primary">CV &amp; GITHUB</span>
          <h2 className="font-headline text-display-md-mobile text-dark-on-surface">
            Resume &amp; Repositories
          </h2>
        </div>

        <div className="p-gutter-md rounded-lg bg-dark-surface-container border border-dark-outline-variant flex flex-col gap-gutter-xs">
          <h3 className="font-title text-title-md text-dark-on-surface">Resume / CV</h3>
          {!resumeUrl ? (
            <p className="font-body text-body-sm text-dark-on-surface-variant">
              Download button stays hidden until your CV PDF is added to public assets.
            </p>
          ) : (
            <div className="flex flex-wrap gap-gutter-sm pt-gutter-xs">
              <a
                href={resumeUrl}
                download
                className="inline-flex items-center gap-gutter-xs px-3 py-2 rounded bg-dark-primary-container text-dark-on-primary-container font-label text-label-md"
              >
                <Download className="w-4 h-4" aria-hidden="true" />
                <span>Download My CV</span>
              </a>
              <a
                href={resumeUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-gutter-xs px-3 py-2 rounded bg-dark-surface-container-low border border-dark-outline-variant text-dark-on-surface font-label text-label-md"
              >
                <ExternalLink className="w-4 h-4" aria-hidden="true" />
                <span>View Resume</span>
              </a>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
