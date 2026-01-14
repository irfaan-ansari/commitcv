"use server";

import {
  FetchResult,
  CacheTagType,
  GithubLanguage,
  GitHubProfileResponse,
  GithubRepositoryResponse,
  GithubCommitGraphResponse,
} from "./types";
import { cacheLife, cacheTag, updateTag } from "next/cache";
import { GITHUB_BASE_URL, GITHUB_TOKEN } from "./site.config";

const GITHUB_HEADERS = {
  Authorization: `Bearer ${GITHUB_TOKEN}`,
  "Content-Type": "application/json",
  "X-GitHub-Api-Version": "2022-11-28",
} as const;

export async function fetchGitHub<T>(
  query: string,
  variables?: Record<string, unknown>
): Promise<FetchResult<T>> {
  try {
    const res = await fetch(GITHUB_BASE_URL!, {
      method: "POST",
      headers: GITHUB_HEADERS,
      body: JSON.stringify({ query, variables }),
    });

    const json = await res.json();

    if (!res.ok) {
      return { error: `HTTP ${res.status}`, data: null };
    }

    if (json.errors?.length) {
      return { error: json.errors[0].message, data: null };
    }

    return { error: null, data: json.data };
  } catch (e) {
    return {
      error: e instanceof Error ? e.message : "Unknown error",
      data: null,
    } as const;
  }
}

/**
 * get profile
 * @returns
 */
export const getGithubProfile = async () => {
  "use cache";
  cacheLife("days");
  cacheTag("profile");
  const query = `
  query {
    viewer {
      login
      name
      avatarUrl
      url
      location
      socialAccounts(first: 10) {
        nodes {
          provider
          url
        }
      }
      repositories {
        totalCount
      }
      followers {
        totalCount
      }
      following {
        totalCount
      }
      gists {
        totalCount
      }
    }
  }
`;

  return await fetchGitHub<GitHubProfileResponse>(query);
};

/**
 * get repos
 * @returns
 */
export const getGithubRepositories = async (limit = 100) => {
  "use cache";
  cacheLife("days");
  cacheTag("repositories");

  const query = `query ($first: Int, $after: String) {
  viewer {
    repositories(
          first: $first
          after: $after
          orderBy: { field: PUSHED_AT, direction: DESC }
          ownerAffiliations: OWNER
          isFork: false
        ) {
      nodes {
        name
        homepageUrl
        url
        pushedAt
        createdAt
        openGraphImageUrl
        stargazerCount
        description
        languages(first: 20) {
          edges {
            size
            node {
              id  
              name
              color
            }
          }
        }  
      }
      pageInfo {
        hasNextPage
        endCursor
      }
    totalCount
    }
  }
}`;
  const response = await fetchGitHub<GithubRepositoryResponse>(query, {
    first: limit,
  });

  return response;
};

/**
 *
 * @param languages_url
 * @returns
 */
export const getGithubLanguages = async () => {
  "use cache";
  cacheLife("days");

  cacheTag("languages");

  let languageMap: Record<string, GithubLanguage> = {};

  let after: string | undefined;
  let hasNextPage = true;

  while (hasNextPage) {
    const res = await getGithubRepositories(100);

    if (res.error !== null) return res;

    res.data.viewer;
    languageMap = {
      ...languageMap,
      ...aggregateLanguages(res.data.viewer.repositories.nodes!),
    };

    hasNextPage = res.data?.viewer.repositories.pageInfo.hasNextPage;
    after = res.data?.viewer.repositories.pageInfo.endCursor ?? undefined;
  }

  const languages = normalizelanguages(Object.values(languageMap));

  return {
    error: null,
    data: languages,
  };
};

/**
 * utils function
 * @param repos
 * @returns
 */
const aggregateLanguages = (
  repos: GithubRepositoryResponse["viewer"]["repositories"]["nodes"]
) => {
  let languageMap: Record<string, GithubLanguage> = {};
  for (const repo of repos) {
    for (const lang of repo.languages.edges) {
      const { id, name, color } = lang.node;

      if (!languageMap[name]) {
        languageMap[name] = {
          id,
          name,
          size: 0,
          color,
        };
      }

      languageMap[name].size += lang.size;
    }
  }
  return languageMap;
};

/**
 * utils function
 * @param languages
 * @returns
 */
const normalizelanguages = (languages: GithubLanguage[]) => {
  const totalSize = languages.reduce((sum, lang) => sum + lang.size, 0);

  languages
    .sort((a, b) => b.size - a.size)
    .forEach((lang) => {
      lang.percentage = (lang.size / totalSize) * 100;
    });
  return languages;
};

export async function getContributions(range: { from: string; to: string }) {
  "use cache";
  cacheLife("days");

  cacheTag("contributions");

  const { from, to } = range;

  const query = `
        query ($from: DateTime!, $to: DateTime!){
          viewer {
            contributionsCollection (from: $from, to: $to) {
              contributionCalendar {
                weeks {
                  contributionDays {
                    date
                    contributionCount
                  }
                }
                months {
                  name
                  firstDay
                  totalWeeks
                }
                
              }
              totalCommitContributions
            }
          }
        }
      `;

  const res = await fetchGitHub<GithubCommitGraphResponse>(query, {
    from,
    to,
  });

  return res;
}

/**
 * function to refresh cached data
 * @param tags
 * @returns
 */
export const refresh = async (tags: CacheTagType | CacheTagType[]) => {
  if (typeof tags == "string") updateTag(tags);
  else {
    for (const tag of tags) {
      updateTag(tag);
    }
  }
  return await new Promise((res) => setTimeout(res, 1000));
};
