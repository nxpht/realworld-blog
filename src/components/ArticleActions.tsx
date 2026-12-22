import { Link } from "react-router";
import type { Article } from "../api/types";
import { useCurrentUser } from "../hooks/useCurrentUser";
import { useDeleteArticle } from "../hooks/useDeleteArticle";
import ConfirmModal from "./ConfirmModal";
import { useState } from "react";
import FavoriteButton from "./FavoriteButton";
type ArticleActionsProps = { article: Article };

function ArticleActions({ article }: ArticleActionsProps) {
  const { user } = useCurrentUser();
  const isAuthor = article.author.username === user?.username;
  const mutation = useDeleteArticle();
  const [isOpen, setIsOpen] = useState(false);
  const handleDelete = () => {
    mutation.mutate(article.slug, {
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
    <FavoriteButton article={article} />
  );
}

export default ArticleActions;
