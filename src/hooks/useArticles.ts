import { getArticles } from "../api/articles";
import { useQuery, keepPreviousData } from "@tanstack/react-query";
export function useArticles(page: number) {
  const { data, isPending, isPlaceholderData, error } = useQuery({
    queryKey: ["articles", page],
    queryFn: ({ signal }) => getArticles(page, signal),
    placeholderData: keepPreviousData,
  });
  return {
    articles: data?.articles ?? [],
    articlesCount: data?.articlesCount ?? 0,
    loading: isPending,
    isUpdating: isPlaceholderData,
    error: error?.message,
  };
}

// const [articles, setArticles] = useState<Article[]>([]);
// const [articlesCount, setArticlesCount] = useState(0);
// const [loading, setLoading] = useState(true);
// const [error, setError] = useState<string | null>(null);

// useEffect(() => {
//   const controller = new AbortController();
//   const signal = controller.signal;
//   const fetchArticles = async () => {
//     setLoading(true);
//     setError(null);
//     try {
//       const data = await getArticles(page, signal);
//       setArticles(data.articles);
//       setArticlesCount(data.articlesCount);
//     } catch (err) {
//       if (signal.aborted) {
//         return;
//       }
//       setError(err instanceof Error ? err.message : "Something went wrong");
//     } finally {
//       if (!signal.aborted) {
//         setLoading(false);
//       }
//     }
//   };
//   fetchArticles();

//   return () => {
//     controller.abort();
//   };
// }, [page]);
// return { articles, articlesCount, loading, error };
