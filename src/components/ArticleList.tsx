import ErrorMessage from "./ErrorMessage";
import { useState } from "react";
import ArticlePreview from "./ArticlePreview";
import { useArticles } from "../hooks/useArticles";
import { ARTICLES_PER_PAGE, type ArticlesFilter } from "../api/articles";
import Loading from "./Loading";
import Pagination from "@mui/material/Pagination";
type ArticleListProps = {
  filters?: ArticlesFilter;
};
function ArticleList({ filters }: ArticleListProps) {
  const [currentPage, setCurrentPage] = useState(1);
  const { articles, articlesCount, loading, error, isUpdating } = useArticles(currentPage, filters);
  const totalPages = Math.ceil(articlesCount / ARTICLES_PER_PAGE);
  return (
    <>
      <div className={`flex flex-col gap-4 my-5 ${isUpdating ? "opacity-50" : ""}`}>
        {error && <ErrorMessage message={error} />}
        {articles.length === 0 && !error && !loading && <p>No articles... yet</p>}
        {loading ? (
          <Loading />
        ) : (
          articles.map((article) => <ArticlePreview article={article} key={article.slug} />)
        )}
      </div>

      {totalPages > 1 && (
        <div className="mt-4 mb-4 flex justify-center">
          <Pagination
            count={totalPages}
            page={currentPage}
            onChange={(_event, page) => setCurrentPage(page)}
            disabled={loading || isUpdating}
            variant="outlined"
            shape="rounded"
            hidePrevButton
            hideNextButton
            sx={{
              "& .MuiPagination-ul": { gap: 0 },
              "& .MuiPaginationItem-root": {
                margin: 0,
                borderRadius: 0,
                borderColor: "var(--color-brand)",
                color: "var(--color-brand)",
              },
              "& .MuiPaginationItem-root.Mui-selected": {
                backgroundColor: "var(--color-brand)",
                color: "#fff",
              },
              "& .MuiPaginationItem-root.Mui-selected:hover": {
                backgroundColor: "var(--color-brand)",
                opacity: 0.9,
              },
            }}
          />
        </div>
      )}
    </>
  );
}

export default ArticleList;
