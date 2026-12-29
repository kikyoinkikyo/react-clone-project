import { useParams } from "react-router";
import { articles } from "../data/articles";
import NotFoundPage from "./NotFoundPage";

function DetailPage() {
  const { id } = useParams();
  const article = articles.find((item) => item.id === id);

  if (!article) return <NotFoundPage message="기사를 찾을 수 없어요." />;

  return (
    <main className="pt-header">
      <h2 className="mx-auto w-235 py-40 text-center text-headline-md">
        {article.title}
      </h2>
    </main>
  );
}

export default DetailPage;
