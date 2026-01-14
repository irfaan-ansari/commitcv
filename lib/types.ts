export interface GitHubFetchOptions {
  method?: "GET" | "POST" | "PUT" | "PATCH" | "DELETE";
  body?: unknown;
  headers?: HeadersInit;
}

interface FetchSuccess<T> {
  error: null;
  data: T;
}

interface FetchError {
  data: null;
  error: string;
}

export type FetchResult<T> = FetchSuccess<T> | FetchError;

export type GitHubSocialAccountProvider = "instagram" | "linkedin" | "twitter";

interface GithubStat {
  totalCount: number;
}
export interface GitHubProfile {
  login: string;
  avatarUrl: string;
  name: string;
  url: string;
  location: string;
  socialAccounts: {
    nodes: { provider: GitHubSocialAccountProvider; url: string }[];
  };
  repositories: GithubStat;
  followers: GithubStat;
  following: GithubStat;
  gists: GithubStat;
}

export type GitHubProfileResponse = {
  viewer: GitHubProfile;
};

export type GithubLanguage = {
  id: string;
  name: string;
  color: string;
  size: number;
  percentage?: number;
};

export type GithubLanguageEdge = {
  size: number;
  node: GithubLanguage;
};

export interface GithubRepository {
  name: string;
  homepageUrl: string;
  url: string;
  pushedAt: string;
  createdAt: string;
  openGraphImageUrl: string;
  stargazerCount: number;
  description: string | null;
  languages: {
    edges: GithubLanguageEdge[];
  };
}

export interface GithubRepositoryResponse {
  viewer: {
    repositories: {
      nodes: GithubRepository[];
      pageInfo: {
        hasNextPage: boolean;
        endCursor: string | null;
      };
    } & GithubStat;
  };
}

export interface GithubCommitGraphResponse {
  viewer: {
    contributionsCollection: {
      contributionCalendar: {
        weeks: ContributionWeek[];
      };
      totalCommitContributions: number;
    };
  };
}

export interface ContributionWeek {
  contributionDays: ContributionDay[];
}

export interface ContributionDay {
  date: string;
  contributionCount: number;
  level: number;
}

interface PostData {
  slug: string;
  title: string;
  date: string;
  excerpt: string;
  tags: string[];
  readTime: string;
}
export interface BlogPost {
  data: PostData;
  content: string;
}

export type CacheTagType =
  | "profile"
  | "languages"
  | "repositories"
  | "contributions";
