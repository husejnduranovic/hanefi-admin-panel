import { useEffect, useState } from "react";
import { useParams, useNavigate, Link } from "react-router-dom";
import { toast } from "react-toastify";
import {
  getArticleById,
  type ArticleDTO,
} from "../../services/article/articleService";
import PageLoader from "../../components/PageLoader";

export default function ArticleDetails() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();

  const [article, setArticle] = useState<ArticleDTO | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!id) return;
    const ctrl = new AbortController();
    let cancelled = false;

    (async () => {
      try {
        const a = await getArticleById(id, ctrl.signal);
        if (cancelled) return;
        setArticle(a);
      } catch (e: any) {
        if (ctrl.signal.aborted) return; // ⬅️ ne toasta abort
        toast.error("Članak nije pronađen.", {
          toastId: "article-details-load",
        }); // ⬅️ dedupe
      } finally {
        if (!cancelled) setLoading(false);
      }
    })();

    return () => {
      cancelled = true;
      ctrl.abort();
    };
  }, [id]);

  if (loading) return <PageLoader label="Učitavanje članka…" />;
  if (!article)
    return <div className="p-8 text-white">Članak nije pronađen.</div>;

  const authorName = article.author?.name ?? article.author?.email ?? "—";
  const when = article.publishedAt ?? article.createdAt;

  return (
    <div className="p-8">
      <div className="max-w-6xl mx-auto rounded-2xl bg-white/5 backdrop-blur-xl border border-white/10 shadow-xl">
        <div className="flex items-center justify-between px-6 py-4 border-b border-white/10">
          <h1 className="text-2xl font-semibold text-white">{article.title}</h1>
          <div className="flex gap-2">
            <Link
              to={`/articles/${article.id}/edit`}
              className="px-4 py-2 rounded-lg bg-emerald-600/80 hover:bg-emerald-600 text-white"
            >
              Uredi
            </Link>
            <button
              onClick={() => navigate("/home/articles")}
              className="px-4 py-2 rounded-lg bg-white/10 hover:bg-white/15 ring-1 ring-white/10 text-white"
            >
              Nazad
            </button>
          </div>
        </div>

        <div className="px-6 py-5 space-y-4 text-white">
          <div className="flex flex-wrap gap-2 text-sm">
            <span className="px-2.5 py-1 rounded-lg bg-white/10 ring-1 ring-white/10">
              Kategorija: {article.category}
            </span>
            <span className="px-2.5 py-1 rounded-lg bg-white/10 ring-1 ring-white/10">
              Autor: {authorName}
            </span>
            <span className="px-2.5 py-1 rounded-lg bg-white/10 ring-1 ring-white/10">
              Datum: {new Date(when).toLocaleString()}
            </span>
            <span className="px-2.5 py-1 rounded-lg bg-white/10 ring-1 ring-white/10">
              Status: {article.status}
            </span>
          </div>

          {article.imageUrl && (
            <div className="px-6 py-4">
              <img
                src={article.imageUrl}
                alt={article.title}
                className="w-full max-w-3xl mx-auto aspect-[16/9] object-cover rounded-xl ring-1 ring-white/10 shadow-lg"
              />
            </div>
          )}

          <div className="prose prose-invert max-w-none">
            <p className="text-white/90 whitespace-pre-wrap">
              {article.content}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
