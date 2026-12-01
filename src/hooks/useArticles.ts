import { getArticles } from "../api/articles";
import { useQuery, keepPreviousData } from "@tanstack/react-query";
export function useArticles(page: number) {
  const { data, isPending, isPlaceholderData, error } = useQuery({
    queryKey: ["articles", page],
    queryFn: ({ signal }) => getArticles(page, signal),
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
