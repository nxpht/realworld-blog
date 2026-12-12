import { Link, useNavigate } from "react-router";
import type { Article } from "../api/types";
import { useCurrentUser } from "../hooks/useCurrentUser";
import { useDeleteArticle } from "../hooks/useDeleteArticle";
type ArticleActionsProps = { article: Article };

function ArticleActions({ article }: ArticleActionsProps) {
  const { user } = useCurrentUser();
  const isAuthor = article.author.username === user?.username;
  const mutation = useDeleteArticle();
  const navigate = useNavigate();

  const handleDelete = () => {
    if (!window.confirm("Delete this article?")) return;
    mutation.mutate(article.slug, { onSuccess: () => navigate("/articles") });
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
        onClick={handleDelete}
        disabled={mutation.isPending}
      >
        {mutation.isPending ? "Deleting..." : "Delete"}
      </button>
      {mutation.error && <p className="text-red-500 text-sm mt-1 pl-1">{mutation.error.message}</p>}
    </>
  ) : (
    <button disabled className="text-white bg-brand rounded-lg text-xs p-2">
      Favorite article
    </button>
  );
}

export default ArticleActions;
