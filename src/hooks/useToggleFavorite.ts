import { useMutation, useQueryClient } from "@tanstack/react-query";
import { favoriteArticle, unfavoriteArticle } from "../api/articles";
import { articleKeys } from "../api/queryKeys";
import type { ArticlesResponse } from "../api/types";

export function useToggleFavorite() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: ({ slug, favorited }: { slug: string; favorited: boolean }) =>
      favorited ? unfavoriteArticle(slug) : favoriteArticle(slug),
    onSuccess: (article) => {
      queryClient.setQueryData(articleKeys.detail(article.slug), article);
      queryClient.setQueriesData<ArticlesResponse>({ queryKey: articleKeys.lists() }, (old) => {
        if (!old) return old;
        return {
          ...old,
          articles: old.articles.map((a) => (a.slug === article.slug ? article : a)),
        };
      });
      queryClient.invalidateQueries({ queryKey: articleKeys.lists(), refetchType: "none" });
    },
  });
}
