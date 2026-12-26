import { useEffect, useState } from 'react';
import { PORTFOLIO_DATA } from '../config/portfolio';

export interface ContributionDay {
  date: string;
  count: number;
  level: 0 | 1 | 2 | 3 | 4;
}

export interface RecentPublicEvent {
  id: string;
  type: string;
  repoName: string;
  createdAt: string;
  commitMessage?: string;
}

export interface GitHubStatsData {
  authenticated: boolean;
  username: string;
  profileUrl: string;
  totalRepos: number | null;
  publicRepos: number | null;
  privateRepos: number | null;
  totalContributions: number | null;
  restrictedContributions: number | null;
  followers: number | null;
  following: number | null;
  totalStars: number | null;
  contributionWeeks: ContributionDay[][];
  recentEvents: RecentPublicEvent[];
  updatedAt: string;
}

interface UseGitHubStatsResult {
  stats: GitHubStatsData | null;
  loading: boolean;
  error: string | null;
}

/**
 * Fetches GitHub statistics via the server-side /api/github-stats proxy (so tokens stay server-side).
 * If deployed on static hosting without /api/github-stats, falls back gracefully to public REST API only.
 */
export function useGitHubStats(): UseGitHubStatsResult {
  const [stats, setStats] = useState<GitHubStatsData | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const controller = new AbortController();
    const username = PORTFOLIO_DATA.owner.githubUsername.trim();

    async function load() {
      try {
        setLoading(true);
        setError(null);

        // 1. Try server-side proxy first (supports private repo count + contribution graph securely)
        const proxyRes = await fetch('/api/github-stats', {
          signal: controller.signal,
          headers: { Accept: 'application/json' },
        }).catch(() => null);

        if (proxyRes && proxyRes.ok) {
          const contentType = proxyRes.headers.get('content-type') ?? '';
          if (contentType.includes('application/json')) {
            const payload = (await proxyRes.json()) as GitHubStatsData;
            if (!controller.signal.aborted) {
              setStats(payload);
              return;
            }
          }
        }

        // 2. Static-hosting snapshot (generated securely at build time via GitHub Actions)
        const snapshotRes = await fetch('/github-stats.json', {
          signal: controller.signal,
          cache: 'no-cache',
          headers: { Accept: 'application/json' },
        }).catch(() => null);

        if (snapshotRes && snapshotRes.ok) {
          const contentType = snapshotRes.headers.get('content-type') ?? '';
          if (contentType.includes('application/json')) {
            const payload = (await snapshotRes.json()) as GitHubStatsData;
            if (!controller.signal.aborted && payload.publicRepos !== null) {
              setStats(payload);
              return;
            }
          }
        }

        // 3. Public-only fallback: strictly public GitHub REST API (never fakes private counts)
        if (!username) return;
        const headers = { Accept: 'application/vnd.github+json' };
        const [profileRes, eventsRes] = await Promise.all([
          fetch(`https://api.github.com/users/${encodeURIComponent(username)}`, {
            signal: controller.signal,
            headers,
          }),
          fetch(
            `https://api.github.com/users/${encodeURIComponent(username)}/events/public?per_page=6`,
            { signal: controller.signal, headers }
          ).catch(() => null),
        ]);

        if (!profileRes.ok) {
          throw new Error('Unable to load live GitHub stats right now.');
        }

        const profile = (await profileRes.json()) as {
          public_repos?: number;
          followers?: number;
          following?: number;
        };

        let recentEvents: RecentPublicEvent[] = [];
        if (eventsRes?.ok) {
          const rawEvents = (await eventsRes.json()) as Array<{
            id: string;
            type: string;
            public?: boolean;
            repo?: { name?: string };
            created_at: string;
            payload?: { commits?: Array<{ message?: string }> };
          }>;
          if (Array.isArray(rawEvents)) {
            recentEvents = rawEvents
              .filter((e) => e.public !== false && typeof e.repo?.name === 'string')
              .slice(0, 4)
              .map((e) => ({
                id: e.id,
                type: e.type,
                repoName: e.repo!.name!.includes('/')
                  ? e.repo!.name!.split('/')[1]
                  : e.repo!.name!,
                createdAt: e.created_at,
                commitMessage: e.payload?.commits?.[0]?.message?.split('\n')[0]?.slice(0, 80),
              }));
          }
        }

        if (!controller.signal.aborted) {
          setStats({
            authenticated: false,
            username,
            profileUrl: `https://github.com/${username}`,
            totalRepos: null,
            publicRepos: typeof profile.public_repos === 'number' ? profile.public_repos : null,
            privateRepos: null,
            totalContributions: null,
            restrictedContributions: null,
            followers: typeof profile.followers === 'number' ? profile.followers : null,
            following: typeof profile.following === 'number' ? profile.following : null,
            totalStars: null,
            contributionWeeks: [],
            recentEvents,
            updatedAt: new Date().toISOString(),
          });
        }
      } catch (err: unknown) {
        if (err instanceof DOMException && err.name === 'AbortError') return;
        setError(err instanceof Error ? err.message : 'Unable to load GitHub statistics.');
      } finally {
        if (!controller.signal.aborted) {
          setLoading(false);
        }
      }
    }

    void load();
    return () => controller.abort();
  }, []);

  return { stats, loading, error };
}
