import { useCurrentUser } from "../hooks/useCurrentUser";
import Container from "../components/Container";
import { useState } from "react";
import ArticleList from "../components/ArticleList";
import Loading from "../components/Loading";
function Profile() {
  const { user, loading } = useCurrentUser();
  const [tab, setTab] = useState<"author" | "favorited">("author");

  if (loading) return <Loading />;
  if (!user) return null;

  const filters = tab === "author" ? { author: user.username } : { favorited: user.username };
  return (
    <>
      <section className="bg-heading flex flex-col items-center gap-3 py-8">
        <img
          src={user.image || "/avatar.png"}
          className="w-[100px] h-[100px] rounded-full object-cover"
          alt=""
        />
        <h1 className="text-white text-2xl font-semibold">{user.username}</h1>
      </section>
      <Container className="">
        <div className="flex border-b border-black/10 gap-2 items-center">
          <button
            type="button"
            className={`px-4 py-2 cursor-pointer -mb-px ${tab === "author" ? "text-brand border-b-2 border-brand" : "text-muted border-transparent border-b-2"}`}
            onClick={() => setTab("author")}
          >
            My Articles
          </button>
          <button
            type="button"
            onClick={() => setTab("favorited")}
            className={`px-4 py-2 cursor-pointer -mb-px ${tab === "favorited" ? "text-brand border-b-2 border-brand" : "text-muted border-transparent border-b-2"}`}
          >
            Favorited Articles
          </button>
        </div>
        <ArticleList key={tab} filters={filters} />
      </Container>
    </>
  );
}
export default Profile;
