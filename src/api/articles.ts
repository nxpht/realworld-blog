import type { Article, ArticleResponse, ArticlesResponse } from "./types";
import { request } from "./client";
export const ARTICLES_PER_PAGE = 3;
export type ArticlesFilter = { author?: string; favorited?: string };

export function getArticles(
  page: number,
  signal?: AbortSignal,
  filters: ArticlesFilter = {},
): Promise<ArticlesResponse> {
  const offset = (page - 1) * ARTICLES_PER_PAGE;
  const params = new URLSearchParams();
  params.set("limit", ARTICLES_PER_PAGE.toString());
  params.set("offset", offset.toString());
  if (filters.author) {
    params.set("author", filters.author);
  }
  if (filters.favorited) {
    params.set("favorited", filters.favorited);
  }
  return request<ArticlesResponse>(`/articles?${params}`, {
    signal,
  });
}

export async function getArticle(slug: string, signal?: AbortSignal): Promise<Article> {
  const data = await request<ArticleResponse>(`/articles/${slug}`, { signal });
  return data.article;
}
