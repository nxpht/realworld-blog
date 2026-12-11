import { getArticles, type ArticlesFilter } from "../api/articles";
import { useQuery, keepPreviousData } from "@tanstack/react-query";
export function useArticles(page: number, filters: ArticlesFilter = {}) {
  const { data, isPending, isPlaceholderData, error } = useQuery({
    queryKey: ["articles", page, filters],
    queryFn: ({ signal }) => getArticles(page, signal, filters),
    placeholderData: keepPreviousData,
  });
  return {
    articles: data?.articles ?? [],
    articlesCount: data?.articlesCount ?? 0,
    loading: isPending,
    isUpdating: isPlaceholderData,
    error: error?.message,
  };
}
