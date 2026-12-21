import { Navigate, useNavigate, useParams } from "react-router";
import { useArticle } from "../hooks/useArticle";
import { useCurrentUser } from "../hooks/useCurrentUser";
import { useUpdateArticle } from "../hooks/useUpdateArticle";
import ArticleForm from "../components/ArticleForm";
import type { ArticleData } from "../api/articles";
import { articleKeys } from "../api/queryKeys";
import { useQueryClient } from "@tanstack/react-query";

function EditArticle() {
  const { slug } = useParams();
  const { article, loading, error } = useArticle(slug!);
  const { user, loading: userLoading } = useCurrentUser();
  const mutation = useUpdateArticle();
  const navigate = useNavigate();
  const queryClient = useQueryClient();
  if (loading || userLoading) return <p>Loading...</p>;
  if (!user) return null;
  if (!article) return <p>{error}</p>;

  if (article.author.username !== user.username) return <Navigate to="/articles" replace />;

  const handleSubmit = async (data: ArticleData) => {
    const updated = await mutation.mutateAsync({ slug: slug!, data });
    navigate(`/articles/${updated.slug}`);
    if (updated.slug !== slug) {
      queryClient.removeQueries({ queryKey: articleKeys.detail(slug!) });
    }
  };
  return <ArticleForm onSubmit={handleSubmit} defaultValues={article} tagsDisabled={true} />;
}

export default EditArticle;
