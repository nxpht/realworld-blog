import Container from "../components/Container";
import Banner from "../components/Banner";
import ArticleList from "../components/ArticleList";

function Home() {
  return (
    <>
      <Banner />
      <section>
        <Container className="">
          <ArticleList />
        </Container>
      </section>
    </>
  );
}

export default Home;
