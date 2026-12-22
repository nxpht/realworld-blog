import { useMutation, useQueryClient } from "@tanstack/react-query";
import { deleteArticle } from "../api/articles";
import { articleKeys } from "../api/queryKeys";
import { useNavigate } from "react-router";

export function useDeleteArticle() {
  const queryClient = useQueryClient();
  const navigate = useNavigate();
  return useMutation({
    mutationFn: deleteArticle,
    onSuccess: (_, slug) => {
      queryClient.invalidateQueries({ queryKey: articleKeys.lists() });
      navigate("/articles", { replace: true });
      queryClient.removeQueries({ queryKey: articleKeys.detail(slug) });
    },
  });
}
