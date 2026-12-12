import { useMutation, useQueryClient } from "@tanstack/react-query";
import { createArticle } from "../api/articles";
import { articleKeys } from "../api/queryKeys";
export function useCreateArticle() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: createArticle,
    onSuccess: (article) => {
      queryClient.invalidateQueries({ queryKey: articleKeys.lists() });
      queryClient.setQueryData(articleKeys.detail(article.slug), article);
    },
  });
}
