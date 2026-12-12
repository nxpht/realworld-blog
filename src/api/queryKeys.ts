import type { ArticlesFilter } from "./articles";

export const articleKeys = {
  all: ["articles"] as const,
  lists: () => [...articleKeys.all, "list"] as const,
  list: (page: number, filters: ArticlesFilter) => [...articleKeys.lists(), page, filters] as const,
  details: () => [...articleKeys.all, "detail"] as const,
  detail: (slug: string) => [...articleKeys.details(), slug] as const,
};

export const userKeys = {
  current: ["user"] as const,
};
