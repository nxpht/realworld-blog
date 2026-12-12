import { useMutation, useQueryClient } from "@tanstack/react-query";
import { updateArticle, type ArticleData } from "../api/articles";
import { articleKeys } from "../api/queryKeys";
export function useUpdateArticle() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ slug, data }: { slug: string; data: ArticleData }) => updateArticle(data, slug),
    onSuccess: (article, variables) => {
      queryClient.removeQueries({ queryKey: articleKeys.detail(variables.slug) });
      queryClient.setQueryData(articleKeys.detail(article.slug), article);
      queryClient.invalidateQueries({ queryKey: articleKeys.lists() });
    },
  });
}
