import { useCurrentUser } from "../hooks/useCurrentUser";
import Container from "../components/Container";
import ArticleList from "../components/ArticleList";
function Profile() {
  const { user, loading } = useCurrentUser();
  if (loading) return <p>Loading...</p>;
  if (!user) return null;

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
        <ArticleList filters={{ author: user.username }} />
      </Container>
    </>
  );
}
export default Profile;
