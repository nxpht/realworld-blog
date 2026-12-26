import ErrorMessage from "../components/ErrorMessage";
import Loading from "../components/Loading";
import { Navigate, useParams } from "react-router";
import { useArticle } from "../hooks/useArticle";
import { useCurrentUser } from "../hooks/useCurrentUser";
import { useUpdateArticle } from "../hooks/useUpdateArticle";
import ArticleForm from "../components/ArticleForm";
import type { ArticleData } from "../api/articles";

function EditArticle() {
  const { slug } = useParams();
  const { article, loading, error } = useArticle(slug!);
  const { user, loading: userLoading } = useCurrentUser();
  const mutation = useUpdateArticle();
  if (loading || userLoading) return <Loading />;
  if (!user) return null;
  if (!article) return <ErrorMessage message={error} />;

  if (article.author.username !== user.username) return <Navigate to="/articles" replace />;

  const handleSubmit = (data: ArticleData) => mutation.mutateAsync({ slug: slug!, data });

  return <ArticleForm onSubmit={handleSubmit} defaultValues={article} tagsDisabled={true} />;
}

export default EditArticle;
