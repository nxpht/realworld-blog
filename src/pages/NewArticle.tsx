import { useCreateArticle } from "../hooks/useCreateArticle";
import ArticleForm from "../components/ArticleForm";
import type { ArticleData } from "../api/articles";

function NewArticle() {
  const mutation = useCreateArticle();
  const handleSubmit = (data: ArticleData) => mutation.mutateAsync(data);
  return <ArticleForm onSubmit={handleSubmit} />;
}
export default NewArticle;
