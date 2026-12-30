import { getArticles } from "@/lib/news";
import NewsList from "./NewsList";

export default async function Page() {
  return <NewsList articles={await getArticles()} />;
}
