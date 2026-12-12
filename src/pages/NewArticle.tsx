import { useNavigate } from "react-router";
import { useCreateArticle } from "../hooks/useCreateArticle";
import ArticleForm from "../components/ArticleForm";
import type { ArticleData } from "../api/articles";

function NewArticle() {
  const mutation = useCreateArticle();
  const navigate = useNavigate();
  const handleSubmit = async (data: ArticleData) => {
    const article = await mutation.mutateAsync(data);
    navigate(`/articles/${article.slug}`);
  };
  return <ArticleForm onSubmit={handleSubmit} />;
}
export default NewArticle;
