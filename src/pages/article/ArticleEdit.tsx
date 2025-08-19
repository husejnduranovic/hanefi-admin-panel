import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import FileInput from "../../components/FileInput";
import { toast } from "react-toastify";
import { useForm, Controller } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import {
  getArticleById,
  patchArticle,
  type ArticleDTO,
} from "../../services/article/articleService";
import PageLoader from "../../components/PageLoader";
import LoadingOverlay from "../../components/LoadingOverlay";

const MAX_IMG = 3 * 1024 * 1024;

const schema = z.object({
  title: z.string().min(3, "Naslov mora imati min. 3 znaka"),
  subtitle: z
    .string()
    .max(160, "Podnaslov max 160 znakova")
    .optional()
    .or(z.literal("")),
  category: z.string().min(1, "Kategorija je obavezna"),
  content: z.string().min(20, "Sadržaj mora imati min. 20 znakova"),
  image: z
    .custom<File | null>((v) => v === null || v instanceof File, {
      message: "Neispravna datoteka",
    })
    .refine((f) => !f || f.size <= MAX_IMG, "Slika max 3MB")
    .refine(
      (f) => !f || f.type.startsWith("image/"),
      "Dozvoljene su samo slike"
    )
    .nullable(),
});

type FormValues = z.infer<typeof schema>;

export default function ArticleEdit() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();

  const [initial, setInitial] = useState<ArticleDTO | null>(null);
  const [loading, setLoading] = useState(true);
  const [imageUrl, setImageUrl] = useState<string | null>(null); // postojeća slika
  const [imageFile, setImageFile] = useState<File | null>(null); // nova slika (ako je izabrana)

  const {
    control,
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<FormValues>({
    resolver: zodResolver(schema),
    defaultValues: {
      title: "",
      subtitle: "",
      category: "",
      content: "",
      image: null,
    },
  });

  // Učitavanje postojećeg članka
  useEffect(() => {
    if (!id) return;
    const ctrl = new AbortController();
    let cancelled = false;

    (async () => {
      try {
        const a = await getArticleById(id, ctrl.signal);
        if (cancelled) return;

        setInitial(a);
        setImageUrl(a.imageUrl);

        reset({
          title: a.title,
          subtitle: a.subtitle ?? "",
          category: a.category,
          content: a.content,
          image: null,
        });
      } catch (e: any) {
        if (ctrl.signal.aborted) return;
        toast.error("Članak nije pronađen.", { toastId: "article-edit-load" });
      } finally {
        if (!cancelled) setLoading(false);
      }
    })();

    return () => {
      cancelled = true;
      ctrl.abort();
    };
  }, [id, reset]);

  const onSubmit = async (values: FormValues) => {
    if (!id) return;
    try {
      await patchArticle(id, {
        title: values.title,
        subtitle: values.subtitle ?? "",
        category: values.category,
        content: values.content,
        image: imageFile ?? undefined, // ako je korisnik izabrao novu sliku
      });
      toast.success("Članak je sačuvan.");
      navigate(`/articles/${id}`);
    } catch (e: any) {
      const msg =
        e?.message && typeof e.message === "string"
          ? e.message
          : "Greška pri čuvanju članka.";
      toast.error(msg);
    }
  };

  if (loading) return <PageLoader label="Učitavanje obrasca…" />;
  if (!initial)
    return <div className="p-8 text-white">Članak nije pronađen.</div>;

  return (
    <div className="p-8">
      <div className="max-w-6xl mx-auto rounded-2xl bg-white/5 backdrop-blur-xl border border-white/10 shadow-xl">
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-white/10">
          <h1 className="text-2xl font-semibold text-white">Uredi članak</h1>
          <button
            onClick={() => navigate(-1)}
            className="px-4 py-2 rounded-lg bg-white/10 hover:bg-white/15 ring-1 ring-white/10 text-white"
          >
            Nazad
          </button>
        </div>

        {/* Slika */}
        <div className="px-6 pt-5">
          <FileInput
            file={imageFile}
            initialUrl={imageUrl}
            onChange={(file) => setImageFile(file)}
            onRemove={() => {
              // Napomena: backend trenutno NE briše sliku bez nove — ovo samo uklanja preview.
              setImageFile(null);
              setImageUrl(null);
            }}
          />
        </div>

        {/* Forma */}
        <form
          onSubmit={handleSubmit(onSubmit)}
          className="p-6 grid grid-cols-1 gap-5 text-white"
        >
          <div>
            <input
              placeholder="Naslov"
              {...register("title")}
              className={`w-full px-4 py-2.5 rounded-xl bg-white/10 placeholder-white/50 ring-1 ring-white/10 focus:ring-2 focus:ring-emerald-500/60 outline-none ${
                errors.title ? "ring-red-400 focus:ring-red-500" : ""
              }`}
            />
            {errors.title && (
              <p className="text-red-400 text-sm mt-1">
                {errors.title.message}
              </p>
            )}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            <div>
              <input
                placeholder="Podnaslov"
                {...register("subtitle")}
                className={`w-full px-4 py-2.5 rounded-xl bg-white/10 placeholder-white/50 ring-1 ring-white/10 focus:ring-2 focus:ring-emerald-500/60 outline-none ${
                  errors.subtitle ? "ring-red-400 focus:ring-red-500" : ""
                }`}
              />
              {errors.subtitle && (
                <p className="text-red-400 text-sm mt-1">
                  {errors.subtitle.message}
                </p>
              )}
            </div>

            <div>
              <input
                placeholder="Kategorija"
                {...register("category")}
                className={`w-full px-4 py-2.5 rounded-xl bg-white/10 placeholder-white/50 ring-1 ring-white/10 focus:ring-2 focus:ring-emerald-500/60 outline-none ${
                  errors.category ? "ring-red-400 focus:ring-red-500" : ""
                }`}
              />
              {errors.category && (
                <p className="text-red-400 text-sm mt-1">
                  {errors.category.message}
                </p>
              )}
            </div>
          </div>

          <div>
            <Controller
              name="image"
              control={control}
              render={({ field }) => (
                <>
                  {/* FileInput već kontroliramo izvan RHF-a — field držimo sinkronizovanim */}
                  <input
                    type="file"
                    accept="image/*"
                    className="hidden"
                    onChange={(e) => {
                      const f = e.target.files?.[0] ?? null;
                      field.onChange(f);
                      setImageFile(f);
                    }}
                  />
                </>
              )}
            />
            {errors.image && (
              <p className="text-red-400 text-sm mt-1">
                {String(errors.image.message)}
              </p>
            )}
          </div>

          <div>
            <textarea
              rows={10}
              placeholder="Sadržaj"
              {...register("content")}
              className={`w-full px-4 py-3 rounded-xl bg-white/10 placeholder-white/50 ring-1 ring-white/10 focus:ring-2 focus:ring-emerald-500/60 outline-none ${
                errors.content ? "ring-red-400 focus:ring-red-500" : ""
              }`}
            />
            {errors.content && (
              <p className="text-red-400 text-sm mt-1">
                {errors.content.message}
              </p>
            )}
          </div>

          <div className="flex justify-end gap-3">
            <button
              type="button"
              onClick={() => navigate(`/articles/${initial.id}`)}
              className="px-4 py-2 rounded-lg bg-white/10 hover:bg-white/15 ring-1 ring-white/10"
            >
              Otkaži
            </button>
            <button
              type="submit"
              disabled={isSubmitting}
              className="px-5 py-2.5 rounded-lg font-semibold text-white bg-gradient-to-r from-emerald-600 to-emerald-700 hover:from-emerald-700 hover:to-emerald-800 shadow-lg shadow-emerald-900/20 disabled:opacity-60"
            >
              {isSubmitting ? "Spremanje…" : "Sačuvaj"}
            </button>
          </div>
        </form>
        <LoadingOverlay show={isSubmitting} label="Spremanje članka…" />
      </div>
    </div>
  );
}
