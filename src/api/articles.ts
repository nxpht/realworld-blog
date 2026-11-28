import type { Article, ArticleResponse, ArticlesResponse } from "./types";
import { request } from "./client";
export const ARTICLES_PER_PAGE = 3;
export function getArticles(page: number): Promise<ArticlesResponse> {
  const offset = (page - 1) * ARTICLES_PER_PAGE;
  return request<ArticlesResponse>(`/articles?limit=${ARTICLES_PER_PAGE}&offset=${offset}`);
}

export async function getArticle(slug: string): Promise<Article> {
  const data = await request<ArticleResponse>(`/articles/${slug}`);
  return data.article;
}
