import { profile } from '@/config/profile';

export interface GitHubRepo {
  id: number;
  name: string;
  description: string | null;
  html_url: string;
  stargazers_count: number;
  forks_count: number;
  language: string | null;
  updated_at: string;
  fork?: boolean;
}

export interface GitHubUserData {
  login: string;
  name: string | null;
  public_repos: number;
  followers: number;
  following: number;
  avatar_url: string;
  html_url: string;
  bio: string | null;
}

export interface GitHubActivitySummary {
  user: GitHubUserData | null;
  repositories: GitHubRepo[];
  languages: { name: string; percentage: number; color: string }[];
  isAvailable: boolean;
  statusMessage?: string;
}

const LANGUAGE_COLORS: Record<string, string> = {
  TypeScript: '#3178c6',
  JavaScript: '#f7df1e',
  Python: '#3572A5',
  'C++': '#f34b7d',
  HTML: '#e34c26',
  CSS: '#563d7c',
  Shell: '#89e051',
  C: '#555555',
};

const unavailable = (message: string): GitHubActivitySummary => ({
  user: null,
  repositories: [],
  languages: [],
  isAvailable: false,
  statusMessage: message,
});

function requestInit(): RequestInit {
  const headers: Record<string, string> = {
    Accept: 'application/vnd.github+json',
  };
  if (typeof window === 'undefined' && process.env.GITHUB_TOKEN?.trim()) {
    headers.Authorization = `Bearer ${process.env.GITHUB_TOKEN.trim()}`;
  }
  const init: RequestInit = { headers };
  if (typeof window === 'undefined') {
    return { ...init, next: { revalidate: 3600 } };
  }
  return init;
}

class GitHubService {
  private username: string;

  constructor() {
    this.username = profile.socials.githubUsername || '';
  }

  public getUsername(): string {
    return this.username;
  }

  public async fetchActivity(): Promise<GitHubActivitySummary> {
    if (!this.username || this.username.includes('GITHUB') || this.username === 'TODO') {
      return unavailable('GitHub username is not yet configured.');
    }

    try {
      const userRes = await fetch(
        `https://api.github.com/users/${this.username}`,
        requestInit()
      );

      if (!userRes.ok) {
        return unavailable(
          userRes.status === 404
            ? `GitHub profile @${this.username} not found.`
            : 'GitHub activity unavailable right now.'
        );
      }

      const user = (await userRes.json()) as GitHubUserData;

      const reposRes = await fetch(
        `https://api.github.com/users/${this.username}/repos?sort=updated&per_page=6`,
        requestInit()
      );

      const repositories: GitHubRepo[] = reposRes.ok ? await reposRes.json() : [];
      const ownRepos = repositories.filter((repo) => !repo.fork);

      const langCounts: Record<string, number> = {};
      let total = 0;
      ownRepos.forEach((repo) => {
        if (repo.language) {
          langCounts[repo.language] = (langCounts[repo.language] || 0) + 1;
          total += 1;
        }
      });

      const languages = Object.entries(langCounts).map(([name, count]) => ({
        name,
        percentage: total > 0 ? Math.round((count / total) * 100) : 0,
        color: LANGUAGE_COLORS[name] || '#8b5cf6',
      }));

      return {
        user,
        repositories: ownRepos,
        languages,
        isAvailable: true,
      };
    } catch {
      return unavailable('GitHub activity unavailable right now.');
    }
  }
}

export const gitHubService = new GitHubService();
