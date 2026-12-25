import { useEffect, useState } from 'react';
import { PORTFOLIO_DATA } from '../config/portfolio';

export interface GitHubRepository {
  id: number;
  name: string;
  description: string | null;
  html_url: string;
  homepage: string | null;
  language: string | null;
  stargazers_count: number;
  fork: boolean;
  updated_at: string;
}

interface UseGitHubReposResult {
  repos: GitHubRepository[];
  loading: boolean;
  error: string | null;
}

export function useGitHubRepos(): UseGitHubReposResult {
  const [repos, setRepos] = useState<GitHubRepository[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const username = PORTFOLIO_DATA.owner.githubUsername.trim();
    if (!username) {
      setLoading(false);
      return;
    }

    const controller = new AbortController();

    async function fetchRepos() {
      try {
        setLoading(true);
        setError(null);
        const response = await fetch(
          `https://api.github.com/users/${encodeURIComponent(username)}/repos?sort=updated&per_page=100`,
          {
            signal: controller.signal,
            headers: {
              Accept: 'application/vnd.github+json',
            },
          }
        );

        if (!response.ok) {
          throw new Error(
            response.status === 403
              ? 'GitHub API rate limit reached. Showing verified portfolio projects.'
              : 'Unable to reach GitHub API right now. Showing verified portfolio projects.'
          );
        }

        const data = (await response.json()) as GitHubRepository[];
        const ownRepos = data.filter((repo) => !repo.fork);
        setRepos(ownRepos);
      } catch (err: unknown) {
        if (err instanceof DOMException && err.name === 'AbortError') return;
        setError(
          err instanceof Error
            ? err.message
            : 'Unable to load live repositories. Showing verified portfolio projects.'
        );
      } finally {
        if (!controller.signal.aborted) {
          setLoading(false);
        }
      }
    }

    void fetchRepos();
    return () => controller.abort();
  }, []);

  return { repos, loading, error };
}
