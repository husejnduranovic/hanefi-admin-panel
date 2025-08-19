import { useNavigate } from "react-router-dom";
import ArticleForm, {
  type ArticlePayload,
} from "../../components/article/ArticleForm";
import { postArticle } from "../../services/article/articleService";
import { toast } from "react-toastify";

export default function ArticleCreate() {
  const navigate = useNavigate();

  const onSubmit = async (payload: ArticlePayload) => {
    try {
      const created = await postArticle({ ...payload, status: "PUBLISHED" });
      toast.success(`Članak objavljen: ${created.title}`);
      navigate("/home/articles"); // your list route
    } catch (e: any) {
      toast.error("Došlo je do greške.");
    }
  };
  return (
    <div className="max-w-6xl mx-auto">
      <ArticleForm onSubmit={onSubmit} />
    </div>
  );
}
