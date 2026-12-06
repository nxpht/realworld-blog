import { getArticle } from "../api/articles";
import { useQuery } from "@tanstack/react-query";
export function useArticle(slug: string) {
  const { data, isPending, isFetching, error } = useQuery({
    queryKey: ["article", slug],
    queryFn: ({ signal }) => getArticle(slug, signal),
  });
  return {
    article: data,
    loading: isPending,
    isRefreshing: isFetching && !isPending,
    error: error?.message,
  };
}

// применить key factory
