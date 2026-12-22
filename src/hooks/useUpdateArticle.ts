import { useMutation, useQueryClient } from "@tanstack/react-query";
import { updateArticle, type ArticleData } from "../api/articles";
import { articleKeys } from "../api/queryKeys";
import { useNavigate } from "react-router";
export function useUpdateArticle() {
  const queryClient = useQueryClient();
  const navigate = useNavigate();
  return useMutation({
    mutationFn: ({ slug, data }: { slug: string; data: ArticleData }) => updateArticle(data, slug),
    onSuccess: (article, variables) => {
      queryClient.setQueryData(articleKeys.detail(article.slug), article);
      queryClient.invalidateQueries({ queryKey: articleKeys.lists() });
      navigate(`/articles/${article.slug}`);
      if (article.slug !== variables.slug) {
        queryClient.removeQueries({ queryKey: articleKeys.detail(variables.slug) });
      }
    },
  });
}
