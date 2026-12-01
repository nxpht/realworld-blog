import Pagination from "@mui/material/Pagination";
import { useState } from "react";
import ArticlePreview from "../components/ArticlePreview";
import Container from "../components/Container";
import Banner from "../components/Banner";
import { useArticles } from "../hooks/useArticles";
import { ARTICLES_PER_PAGE } from "../api/articles";

function Home() {
  const [currentPage, setCurrentPage] = useState(1);
  const { articles, articlesCount, loading, error, isUpdating } = useArticles(currentPage);
  const totalPages = Math.ceil(articlesCount / ARTICLES_PER_PAGE);

  return (
    <>
      <Banner />
      <section>
        <Container className="">
          <div className={`flex flex-col gap-4 my-5 ${isUpdating ? "opacity-50" : ""}`}>
            {error && <p>{error}</p>}
            {loading ? (
              <p>Loading...</p>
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
        </Container>
      </section>
    </>
  );
}

export default Home;
