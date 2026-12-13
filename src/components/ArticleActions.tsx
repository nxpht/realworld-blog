import { Link, useNavigate } from "react-router";
import type { Article } from "../api/types";
import { useCurrentUser } from "../hooks/useCurrentUser";
import { useDeleteArticle } from "../hooks/useDeleteArticle";
import ConfirmModal from "./ConfirmModal";
import { useState } from "react";
import { articleKeys } from "../api/queryKeys";
import { useQueryClient } from "@tanstack/react-query";
type ArticleActionsProps = { article: Article };

function ArticleActions({ article }: ArticleActionsProps) {
  const { user } = useCurrentUser();
  const isAuthor = article.author.username === user?.username;
  const mutation = useDeleteArticle();
  const navigate = useNavigate();
  const [isOpen, setIsOpen] = useState(false);
  const queryClient = useQueryClient();
  const handleDelete = () => {
    mutation.mutate(article.slug, {
      onSuccess: () => {
        navigate("/articles", { replace: true });
        queryClient.removeQueries({ queryKey: articleKeys.detail(article.slug) });
      },
      onError: () => setIsOpen(false),
    });
  };
  return isAuthor ? (
    <>
      <Link
        to={`/articles/${article.slug}/edit`}
        className="rounded-lg text-xs p-2 border border-muted text-muted"
      >
        Edit
      </Link>
      <button
        className="rounded-lg text-xs p-2 border border-danger text-danger cursor-pointer hover:bg-danger hover:text-white disabled:opacity-50 disabled:cursor-not-allowed"
        onClick={() => setIsOpen(true)}
        disabled={mutation.isPending}
      >
        Delete
      </button>
      {mutation.error && <p className="text-red-500 text-sm mt-1 pl-1">{mutation.error.message}</p>}
      <ConfirmModal
        open={isOpen}
        message="Are you sure you want to delete this article?"
        onConfirm={handleDelete}
        onCancel={() => setIsOpen(false)}
        isPending={mutation.isPending}
      />
    </>
  ) : (
    <button disabled className="text-white bg-brand rounded-lg text-xs p-2">
      Favorite article
    </button>
  );
}

export default ArticleActions;
