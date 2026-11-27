import { useState, useEffect } from "react";
import type { Article } from "../api/types";
import { getArticle } from "../api/articles";
export function useArticle(slug: string) {
  const [article, setArticle] = useState<Article>();
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  useEffect(() => {
    const fetchArticle = async () => {
      setLoading(true);
      setError(null);
      try {
        const data: Article = await getArticle(slug);
        setArticle(data);
      } catch (err) {
        setError(err instanceof Error ? err.message : "Something went wrong");
      } finally {
        setLoading(false);
      }
    };
    fetchArticle();
  }, [slug]);
  return { article, loading, error };
}
