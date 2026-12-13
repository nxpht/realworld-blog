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

export type ArticleData = {
  title: string;
  description: string;
  body: string;
  tagList: string[];
};
export async function createArticle(data: ArticleData): Promise<Article> {
  const res = await request<ArticleResponse>("/articles", {
    method: "POST",
    body: { article: data },
  });
  return res.article;
}

export async function updateArticle(data: ArticleData, slug: string): Promise<Article> {
  const res = await request<ArticleResponse>(`/articles/${slug}`, {
    method: "PUT",
    body: { article: data },
  });
  return res.article;
}

export async function deleteArticle(slug: string): Promise<void> {
  await request<void>(`/articles/${slug}`, { method: "DELETE" });
}

export async function favoriteArticle(slug: string): Promise<Article> {
  const data = await request<ArticleResponse>(`/articles/${slug}/favorite`, { method: "POST" });
  return data.article;
}
export async function unfavoriteArticle(slug: string): Promise<Article> {
  const data = await request<ArticleResponse>(`/articles/${slug}/favorite`, { method: "DELETE" });
  return data.article;
}
