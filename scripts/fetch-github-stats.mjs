import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const GITHUB_USERNAME = 'SayanKumarPatra';
const OUTPUT_PATH = path.resolve(__dirname, '../public/github-stats.json');

function mapContributionLevel(level) {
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

async function fetchPublicStars(headers) {
  try {
    const res = await fetch(
      `https://api.github.com/users/${encodeURIComponent(GITHUB_USERNAME)}/repos?per_page=100`,
      { headers }
    );
    if (!res.ok) return { publicReposCount: null, totalStars: null };
    const repos = await res.json();
    if (!Array.isArray(repos)) return { publicReposCount: null, totalStars: null };
    const owned = repos.filter((r) => !r.fork);
    const totalStars = owned.reduce((sum, r) => sum + (Number(r.stargazers_count) || 0), 0);
    return { publicReposCount: owned.length, totalStars };
  } catch {
    return { publicReposCount: null, totalStars: null };
  }
}

async function main() {
  const token = (process.env.PORTFOLIO_STATS_TOKEN || process.env.GITHUB_TOKEN || '').trim();
  if (!token) {
    console.log('No PORTFOLIO_STATS_TOKEN/GITHUB_TOKEN set; skipping static GitHub stats snapshot.');
    return;
  }

  const headers = {
    Accept: 'application/vnd.github+json',
    Authorization: `Bearer ${token}`,
    'Content-Type': 'application/json',
    'User-Agent': 'sayankumarpatra-portfolio-build',
  };

  // Strictly aggregate counts and contribution calendar only — NEVER private repo names or code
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

  try {
    const [gqlRes, publicMeta] = await Promise.all([
      fetch('https://api.github.com/graphql', {
        method: 'POST',
        headers,
        body: JSON.stringify({ query, variables: { login: GITHUB_USERNAME } }),
      }),
      fetchPublicStars(headers),
    ]);

    if (!gqlRes.ok) {
      console.warn(`GitHub GraphQL returned HTTP ${gqlRes.status}; skipping snapshot.`);
      return;
    }

    const json = await gqlRes.json();
    const viewerLogin = json?.data?.viewer?.login?.toLowerCase();
    const user = json?.data?.user;
    if (json?.errors || !user) {
      console.warn('GitHub GraphQL did not return user stats; skipping snapshot.');
      return;
    }

    const isOwnerViewer = viewerLogin === GITHUB_USERNAME.toLowerCase();
    const publicRepos =
      typeof user.publicRepos?.totalCount === 'number'
        ? user.publicRepos.totalCount
        : publicMeta.publicReposCount;
    const privateRepos =
      isOwnerViewer && typeof user.privateRepos?.totalCount === 'number'
        ? user.privateRepos.totalCount
        : null;
    const totalRepos =
      publicRepos !== null && privateRepos !== null ? publicRepos + privateRepos : null;

    const calendar = user.contributionsCollection?.contributionCalendar;
    const contributionWeeks = Array.isArray(calendar?.weeks)
      ? calendar.weeks.map((week) =>
          week.contributionDays.map((day) => ({
            date: day.date,
            count: Number(day.contributionCount) || 0,
            level: mapContributionLevel(day.contributionLevel),
          }))
        )
      : [];

    const payload = {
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
      followers: typeof user.followers?.totalCount === 'number' ? user.followers.totalCount : null,
      following: typeof user.following?.totalCount === 'number' ? user.following.totalCount : null,
      totalStars: publicMeta.totalStars,
      contributionWeeks,
      recentEvents: [],
      updatedAt: new Date().toISOString(),
    };

    fs.mkdirSync(path.dirname(OUTPUT_PATH), { recursive: true });
    fs.writeFileSync(OUTPUT_PATH, JSON.stringify(payload), 'utf8');
    console.log('Generated public/github-stats.json with aggregate GitHub counts.');
  } catch (err) {
    console.warn('Unable to generate static GitHub stats snapshot:', err?.message || 'unknown error');
  }
}

void main();
