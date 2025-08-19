import { useEffect, useState } from "react";
import ArticleList from "../../components/article/ArticleList";
import {
  getArticles,
  type ArticleDTO,
} from "../../services/article/articleService";
import { toast } from "react-toastify";
import PageLoader from "../../components/PageLoader";

type UiArticle = {
  id: number | string;
  title: string;
  category: string;
  date: string; // ti u tabeli prikazuješ string
  author: string; // backend ga zasad nema -> stavit ćemo "—"
  imageUrl?: string;
};

function mapDto(a: ArticleDTO) {
  const when = a.publishedAt ?? a.createdAt;
  const authorName = a.author?.name ?? a.author?.email ?? "—";
  return {
    id: a.id,
    title: a.title,
    category: a.category,
    date: new Date(when).toISOString().slice(0, 10),
    author: authorName,
    imageUrl: a.imageUrl ?? undefined,
  };
}

export default function HomeArticles() {
  const [items, setItems] = useState<UiArticle[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const ctrl = new AbortController();
    let cancelled = false;

    (async () => {
      try {
        const res = await getArticles({ page: 1, limit: 20 }, ctrl.signal);
        if (cancelled) return;
        console.log("items", res.items);
        setItems(res.items.map(mapDto));
      } catch (e: any) {
        if (ctrl.signal.aborted) return;

        toast.error("Greška pri učitavanju članaka.", {
          toastId: "articles-load-error",
        });
      } finally {
        if (!cancelled) setLoading(false);
      }
    })();

    return () => {
      cancelled = true;
      ctrl.abort();
    };
  }, []);

  if (loading) return <PageLoader label="Učitavanje liste…" />;
  return (
    <div className="max-w-6xl mx-auto">
      <ArticleList items={items} />
    </div>
  );
}
