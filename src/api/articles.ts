import type { Article, ArticleResponse, ArticlesResponse } from "./types";
export const ARTICLES_PER_PAGE = 3;
export async function getArticles(page: number): Promise<ArticlesResponse> {
  const offset = (page - 1) * ARTICLES_PER_PAGE;
  const res = await fetch(
    `https://realworld.habsida.net/api/articles?limit=${ARTICLES_PER_PAGE}&offset=${offset}`,
  );
  if (!res.ok) {
    throw new Error(res.status === 429 ? "Too many requests" : `Request failed: ${res.status}`);
  }
  return await res.json();
}

export async function getArticle(slug: string): Promise<Article> {
  const res = await fetch(`https://realworld.habsida.net/api/articles/${slug}`);
  if (!res.ok) {
    throw new Error(res.status === 404 ? "Article not found" : `Request failed: ${res.status}`);
  }
  const data: ArticleResponse = await res.json();
  return data.article;
}
