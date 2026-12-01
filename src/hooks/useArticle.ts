import { getArticle } from "../api/articles";
import { useQuery } from "@tanstack/react-query";
export function useArticle(slug: string) {
  const { data, isPending, error } = useQuery({
    queryKey: ["article", slug],
    queryFn: ({ signal }) => getArticle(slug, signal),
  });
  return {
    article: data,
    loading: isPending,
    error: error?.message,
  };
}

// const [article, setArticle] = useState<Article>();
// const [loading, setLoading] = useState(true);
// const [error, setError] = useState<string | null>(null);
// useEffect(() => {
//   const controller = new AbortController();
//   const signal = controller.signal;
//   const fetchArticle = async () => {
//     setLoading(true);
//     setError(null);
//     try {
//       const data: Article = await getArticle(slug, signal);
//       setArticle(data);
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
//   fetchArticle();
//   return () => {
//     controller.abort();
//   };
// }, [slug]);
// return { article, loading, error };
