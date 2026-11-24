import { useEffect, useState } from "react";
import { getArticles } from "../api/articles";
import type { Article } from "../api/types";
export function useArticles(page: number) {
  const [articles, setArticles] = useState<Article[]>([]);
  const [articlesCount, setArticlesCount] = useState(0);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchArticles = async () => {
      setLoading(true);
      setError(null);
      try {
        const data = await getArticles(page);
        setArticles(data.articles);
        setArticlesCount(data.articlesCount);
      } catch (err) {
        setError(err instanceof Error ? err.message : "Something went wrong");
      } finally {
        setLoading(false);
      }
    };
    fetchArticles();
  }, [page]);
  return { articles, articlesCount, loading, error };
}
