import { useEffect, useState } from 'react';
import { PORTFOLIO_DATA } from '../config/portfolio';

export interface GitHubProfile {
  login: string;
  name: string | null;
  avatar_url: string;
  html_url: string;
  bio: string | null;
  public_repos: number;
  followers: number;
  following: number;
  created_at: string;
}

export interface GitHubEvent {
  id: string;
  type: string;
  repo: {
    name: string;
  };
  created_at: string;
  payload?: {
    commits?: Array<{ sha: string; message: string }>;
    ref_type?: string;
    action?: string;
  };
}

interface UseGitHubActivityResult {
  profile: GitHubProfile | null;
  events: GitHubEvent[];
  loading: boolean;
  error: string | null;
}

export function useGitHubActivity(): UseGitHubActivityResult {
  const [profile, setProfile] = useState<GitHubProfile | null>(null);
  const [events, setEvents] = useState<GitHubEvent[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const username = PORTFOLIO_DATA.owner.githubUsername.trim();
    if (!username) {
      setLoading(false);
      return;
    }

    const controller = new AbortController();

    async function fetchActivity() {
      try {
        setLoading(true);
        setError(null);
        const headers = { Accept: 'application/vnd.github+json' };

        const [profileRes, eventsRes] = await Promise.all([
          fetch(`https://api.github.com/users/${encodeURIComponent(username)}`, {
            signal: controller.signal,
            headers,
          }),
          fetch(
            `https://api.github.com/users/${encodeURIComponent(username)}/events/public?per_page=10`,
            {
              signal: controller.signal,
              headers,
            }
          ),
        ]);

        if (!profileRes.ok) {
          throw new Error(
            profileRes.status === 403
              ? 'GitHub API rate limit reached.'
              : 'Unable to load live GitHub profile right now.'
          );
        }

        const profileData = (await profileRes.json()) as GitHubProfile;
        setProfile(profileData);

        if (eventsRes.ok) {
          const eventData = (await eventsRes.json()) as GitHubEvent[];
          setEvents(Array.isArray(eventData) ? eventData.slice(0, 6) : []);
        }
      } catch (err: unknown) {
        if (err instanceof DOMException && err.name === 'AbortError') return;
        setError(
          err instanceof Error ? err.message : 'Unable to reach GitHub API right now.'
        );
      } finally {
        if (!controller.signal.aborted) {
          setLoading(false);
        }
      }
    }

    void fetchActivity();
    return () => controller.abort();
  }, []);

  return { profile, events, loading, error };
}
