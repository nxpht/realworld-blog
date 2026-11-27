import type { Article, ArticleResponse, ArticlesResponse } from "./types";
const BASE_URL = import.meta.env.VITE_API_URL;
export const ARTICLES_PER_PAGE = 3;
export async function getArticles(page: number): Promise<ArticlesResponse> {
  const offset = (page - 1) * ARTICLES_PER_PAGE;
  const res = await fetch(`${BASE_URL}/articles?limit=${ARTICLES_PER_PAGE}&offset=${offset}`);
  if (!res.ok) {
    throw new Error(res.status === 429 ? "Too many requests" : `Request failed: ${res.status}`);
  }
  return await res.json();
}

export async function getArticle(slug: string | undefined): Promise<Article> {
  const res = await fetch(`${BASE_URL}/articles/${slug}`);
  if (!res.ok) {
    throw new Error(res.status === 404 ? "Article not found" : `Request failed: ${res.status}`);
  }
  const data: ArticleResponse = await res.json();
  return data.article;
}
