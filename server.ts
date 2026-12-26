import 'dotenv/config';
import express, { type Request, type Response } from 'express';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PORT = Number(process.env.PORT) || 3000;
const GITHUB_USERNAME = 'SayanKumarPatra';
const CACHE_TTL_MS = 5 * 60 * 1000; // 5 minutes in-memory cache

interface ContributionDay {
  date: string;
  count: number;
  level: 0 | 1 | 2 | 3 | 4;
}

interface RecentPublicEvent {
  id: string;
  type: string;
  repoName: string;
  createdAt: string;
  commitMessage?: string;
}

interface GitHubStatsPayload {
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

let cachedStats: { data: GitHubStatsPayload; expiresAt: number } | null = null;

function mapContributionLevel(level?: string): 0 | 1 | 2 | 3 | 4 {
  switch (level) {
    case 'FIRST_QUARTILE':
      return 1;
    case 'SECOND_QUARTILE':
      return 2;
    case 'THIRD_QUARTILE':
      return 3;
    case 'FOURTH_QUARTILE':
      return 4;
    default:
      return 0;
  }
}

async function fetchPublicRecentEvents(headers: Record<string, string>): Promise<RecentPublicEvent[]> {
  try {
    const res = await fetch(
      `https://api.github.com/users/${encodeURIComponent(GITHUB_USERNAME)}/events/public?per_page=8`,
      { headers }
    );
    if (!res.ok) return [];
    const raw = (await res.json()) as Array<{
      id: string;
      type: string;
      public?: boolean;
      repo?: { name?: string };
      created_at: string;
      payload?: { commits?: Array<{ message?: string }> };
    }>;
    if (!Array.isArray(raw)) return [];
    // Strictly include public events only — never expose private repo names or messages
    return raw
      .filter((event) => event.public !== false && typeof event.repo?.name === 'string')
      .slice(0, 5)
      .map((event) => ({
        id: event.id,
        type: event.type,
        repoName: event.repo!.name!.includes('/')
          ? event.repo!.name!.split('/')[1]
          : event.repo!.name!,
        createdAt: event.created_at,
        commitMessage: event.payload?.commits?.[0]?.message?.split('\n')[0]?.slice(0, 90),
      }));
  } catch {
    return [];
  }
}

async function fetchPublicStarsAndRepos(headers: Record<string, string>): Promise<{
  publicReposCount: number | null;
  totalStars: number | null;
}> {
  try {
    const res = await fetch(
      `https://api.github.com/users/${encodeURIComponent(GITHUB_USERNAME)}/repos?per_page=100`,
      { headers }
    );
    if (!res.ok) return { publicReposCount: null, totalStars: null };
    const repos = (await res.json()) as Array<{ fork?: boolean; stargazers_count?: number }>;
    if (!Array.isArray(repos)) return { publicReposCount: null, totalStars: null };
    const owned = repos.filter((r) => !r.fork);
    const totalStars = owned.reduce((sum, r) => sum + (Number(r.stargazers_count) || 0), 0);
    return { publicReposCount: owned.length, totalStars };
  } catch {
    return { publicReposCount: null, totalStars: null };
  }
}

async function buildGitHubStats(): Promise<GitHubStatsPayload> {
  const token = process.env.GITHUB_TOKEN?.trim();
  const baseHeaders: Record<string, string> = {
    Accept: 'application/vnd.github+json',
    'User-Agent': 'sayankumarpatra-portfolio-server',
  };

  // Authenticated GraphQL path — returns ONLY aggregate counts (never private repo names/code)
  if (token) {
    try {
      const authHeaders: Record<string, string> = {
        ...baseHeaders,
        Authorization: `Bearer ${token}`,
        'Content-Type': 'application/json',
      };

      const query = `
        query PortfolioGitHubStats($login: String!) {
          viewer { login }
          user(login: $login) {
            login
            followers { totalCount }
            following { totalCount }
            publicRepos: repositories(privacy: PUBLIC, ownerAffiliations: OWNER, isFork: false) {
              totalCount
            }
            privateRepos: repositories(privacy: PRIVATE, ownerAffiliations: OWNER, isFork: false) {
              totalCount
            }
            contributionsCollection {
              restrictedContributionsCount
              contributionCalendar {
                totalContributions
                weeks {
                  contributionDays {
                    date
                    contributionCount
                    contributionLevel
                  }
                }
              }
            }
          }
        }
      `;

      const [gqlRes, publicReposMeta, recentEvents] = await Promise.all([
        fetch('https://api.github.com/graphql', {
          method: 'POST',
          headers: authHeaders,
          body: JSON.stringify({ query, variables: { login: GITHUB_USERNAME } }),
        }),
        fetchPublicStarsAndRepos(authHeaders),
        fetchPublicRecentEvents(authHeaders),
      ]);

      if (gqlRes.ok) {
        const json = (await gqlRes.json()) as {
          errors?: Array<{ message: string }>;
          data?: {
            viewer?: { login?: string };
            user?: {
              login?: string;
              followers?: { totalCount?: number };
              following?: { totalCount?: number };
              publicRepos?: { totalCount?: number };
              privateRepos?: { totalCount?: number };
              contributionsCollection?: {
                restrictedContributionsCount?: number;
                contributionCalendar?: {
                  totalContributions?: number;
                  weeks?: Array<{
                    contributionDays: Array<{
                      date: string;
                      contributionCount: number;
                      contributionLevel: string;
                    }>;
                  }>;
                };
              };
            };
          };
        };

        const viewerLogin = json.data?.viewer?.login?.toLowerCase();
        const user = json.data?.user;

        if (!json.errors && user) {
          const isOwnerViewer = viewerLogin === GITHUB_USERNAME.toLowerCase();
          const publicRepos =
            typeof user.publicRepos?.totalCount === 'number'
              ? user.publicRepos.totalCount
              : publicReposMeta.publicReposCount;
          // Expose private repo count ONLY when the authenticated viewer matches the portfolio owner
          const privateRepos =
            isOwnerViewer && typeof user.privateRepos?.totalCount === 'number'
              ? user.privateRepos.totalCount
              : null;
          const totalRepos =
            publicRepos !== null && privateRepos !== null ? publicRepos + privateRepos : null;

          const calendar = user.contributionsCollection?.contributionCalendar;
          const contributionWeeks: ContributionDay[][] = Array.isArray(calendar?.weeks)
            ? calendar.weeks.map((week) =>
                week.contributionDays.map((day) => ({
                  date: day.date,
                  count: Number(day.contributionCount) || 0,
                  level: mapContributionLevel(day.contributionLevel),
                }))
              )
            : [];

          return {
            authenticated: isOwnerViewer,
            username: GITHUB_USERNAME,
            profileUrl: `https://github.com/${GITHUB_USERNAME}`,
            totalRepos,
            publicRepos,
            privateRepos,
            totalContributions:
              typeof calendar?.totalContributions === 'number'
                ? calendar.totalContributions
                : null,
            restrictedContributions:
              typeof user.contributionsCollection?.restrictedContributionsCount === 'number'
                ? user.contributionsCollection.restrictedContributionsCount
                : null,
            followers:
              typeof user.followers?.totalCount === 'number' ? user.followers.totalCount : null,
            following:
              typeof user.following?.totalCount === 'number' ? user.following.totalCount : null,
            totalStars: publicReposMeta.totalStars,
            contributionWeeks,
            recentEvents,
            updatedAt: new Date().toISOString(),
          };
        }
      }
    } catch {
      // Fall through cleanly to public REST API without exposing token or internal details
    }
  }

  // Unauthenticated public fallback — strictly real public data, privateRepos stays null
  const [profileRes, publicReposMeta, recentEvents] = await Promise.all([
    fetch(`https://api.github.com/users/${encodeURIComponent(GITHUB_USERNAME)}`, {
      headers: baseHeaders,
    }).catch(() => null),
    fetchPublicStarsAndRepos(baseHeaders),
    fetchPublicRecentEvents(baseHeaders),
  ]);

  let publicRepos: number | null = publicReposMeta.publicReposCount;
  let followers: number | null = null;
  let following: number | null = null;

  if (profileRes?.ok) {
    const profile = (await profileRes.json()) as {
      public_repos?: number;
      followers?: number;
      following?: number;
    };
    if (typeof profile.public_repos === 'number') publicRepos = profile.public_repos;
    if (typeof profile.followers === 'number') followers = profile.followers;
    if (typeof profile.following === 'number') following = profile.following;
  }

  return {
    authenticated: false,
    username: GITHUB_USERNAME,
    profileUrl: `https://github.com/${GITHUB_USERNAME}`,
    totalRepos: null,
    publicRepos,
    privateRepos: null,
    totalContributions: null,
    restrictedContributions: null,
    followers,
    following,
    totalStars: publicReposMeta.totalStars,
    contributionWeeks: [],
    recentEvents,
    updatedAt: new Date().toISOString(),
  };
}

async function startServer() {
  const app = express();
  app.disable('x-powered-by');

  app.get('/api/github-stats', async (_req: Request, res: Response) => {
    try {
      const now = Date.now();
      if (cachedStats && now < cachedStats.expiresAt) {
        res.setHeader('Cache-Control', 'public, max-age=120');
        res.json(cachedStats.data);
        return;
      }

      const data = await buildGitHubStats();
      cachedStats = { data, expiresAt: now + CACHE_TTL_MS };
      res.setHeader('Cache-Control', 'public, max-age=120');
      res.json(data);
    } catch {
      res.status(502).json({
        error: 'Unable to fetch GitHub statistics right now.',
      });
    }
  });

  const isProd = process.env.NODE_ENV === 'production';

  if (!isProd) {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distDir = path.resolve(__dirname, 'dist');
    app.use(express.static(distDir));
    app.get('*', (_req: Request, res: Response) => {
      res.sendFile(path.join(distDir, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Server listening on http://localhost:${PORT}`);
  });
}

void startServer();
