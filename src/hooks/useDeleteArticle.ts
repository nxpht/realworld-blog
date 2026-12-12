import { useMutation, useQueryClient } from "@tanstack/react-query";
import { deleteArticle } from "../api/articles";
import { articleKeys } from "../api/queryKeys";

export function useDeleteArticle() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: deleteArticle,
    onSuccess: (_, slug) => {
      queryClient.removeQueries({ queryKey: articleKeys.detail(slug) });
      queryClient.invalidateQueries({ queryKey: articleKeys.lists() });
    },
  });
}
