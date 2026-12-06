import { getArticle } from "../api/articles";
import { useQuery } from "@tanstack/react-query";
export function useArticle(slug: string) {
  const { data, isPending, error } = useQuery({
    queryKey: ["article", slug],
    queryFn: ({ signal }) => getArticle(slug, signal),
  });
  return {
    article: data,
    loading: isPending,
    error: error?.message,
  };
}

// применить key factory
