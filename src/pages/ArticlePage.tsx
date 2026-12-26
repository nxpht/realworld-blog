import ErrorMessage from "../components/ErrorMessage";
import Loading from "../components/Loading";
import Markdown from "react-markdown";
import remarkGfm from "remark-gfm";
import { useParams } from "react-router";
import Container from "../components/Container";
import ArticleActions from "../components/ArticleActions";
import AuthorMeta from "../components/AuthorMeta";
import { useArticle } from "../hooks/useArticle";
function ArticlePage() {
  const { slug } = useParams();
  const { article, loading, error, isRefreshing } = useArticle(slug!);
  if (loading) return <Loading />;
  if (!article) return <ErrorMessage message={error} />;
  return (
    <>
      <section className="bg-heading py-10 text-white mt-[118px]">
        <Container className="">
          {error && (
            <p className="mb-3 rounded bg-yellow-100 px-3 py-1 text-sm text-yellow-800">
              failed to update showing old version
            </p>
          )}
          {isRefreshing && <p className="mb-3 text-sm text-white/70">updating...</p>}
          <h1 className="text-5xl mb-5">{article.title}</h1>
          <AuthorMeta author={article.author} date={article.createdAt} variant="dark" />
        </Container>
      </section>

      <Container className="">
        <div className="prose max-w-none mt-8">
          <Markdown remarkPlugins={[remarkGfm]}>{article.body}</Markdown>
        </div>
        <div className="flex items-center gap-2 mt-5 mb-5">
          {article.tagList.map((tag) => (
            <div className="tag" key={tag}>
              {tag}
            </div>
          ))}
        </div>
        <div className="flex gap-2 justify-center">
          <AuthorMeta author={article.author} date={article.createdAt} variant="light" />
          <ArticleActions article={article} />
        </div>
      </Container>
    </>
  );
}

export default ArticlePage;
