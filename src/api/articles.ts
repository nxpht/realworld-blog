import type { Article, ArticleResponse, ArticlesResponse } from "./types";
import { request } from "./client";
export const ARTICLES_PER_PAGE = 3;
export function getArticles(page: number, signal?: AbortSignal): Promise<ArticlesResponse> {
  const offset = (page - 1) * ARTICLES_PER_PAGE;
  return request<ArticlesResponse>(`/articles?limit=${ARTICLES_PER_PAGE}&offset=${offset}`, {
    signal,
  });
}

export async function getArticle(slug: string, signal?: AbortSignal): Promise<Article> {
  const data = await request<ArticleResponse>(`/articles/${slug}`, { signal });
  return data.article;
}

// test
