import type { Article } from "../api/types";
import { useToggleFavorite } from "../hooks/useToggleFavorite";
import { useAuthStore } from "../store/authStore";
import FavoriteIcon from "@mui/icons-material/Favorite";
import FavoriteBorderIcon from "@mui/icons-material/FavoriteBorder";
type FavoriteButtonProps = {
  article: Article;
};
function FavoriteButton({ article }: FavoriteButtonProps) {
  const token = useAuthStore((state) => state.token);
  const mutation = useToggleFavorite();
  const handleClick = () => {
    mutation.mutate({ slug: article.slug, favorited: article.favorited });
  };

  return (
    <button
      className="cursor-pointer inline-flex items-center justify-between gap-2 px-4 py-2 rounded-lg border border-brand text-sm text-brand disabled:cursor-not-allowed disabled:opacity-50"
      onClick={handleClick}
      disabled={!token || mutation.isPending}
      title={mutation.error?.message}
    >
      {article.favorited ? <FavoriteIcon /> : <FavoriteBorderIcon />}
      {article.favoritesCount}
    </button>
  );
}

export default FavoriteButton;
