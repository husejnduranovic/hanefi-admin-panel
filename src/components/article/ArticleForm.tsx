import { useForm, Controller } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import Textarea from "../TextArea";
import FileInput from "../FileInput";
import Input from "../Input";
import CategorySelect from "../CategorySelect";
import LoadingOverlay from "../LoadingOverlay";

const MAX_IMG = 3 * 1024 * 1024; // 3MB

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

export type ArticlePayload = {
  title: string;
  subtitle?: string;
  category: string;
  content: string;
  image?: File | null;
};

export default function ArticleForm({
  onSubmit,
}: {
  onSubmit?: (payload: ArticlePayload) => Promise<void> | void;
}) {
  const {
    control,
    handleSubmit,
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
    shouldFocusError: true,
  });

  const submit = async (values: FormValues) => {
    const payload: ArticlePayload = {
      title: values.title,
      subtitle: values.subtitle || "",
      category: values.category,
      content: values.content,
      image: values.image ?? null,
    };
    // Bez lokalnih toastova i bez reset-a:
    if (onSubmit) {
      await onSubmit(payload);
    }
  };

  return (
    <div className="rounded-md bg-white/5 backdrop-blur-xl border border-white/10 shadow-xl">
      <div className="px-6 py-5 border-b border-white/10">
        <h2 className="text-xl font-semibold text-white">Dodaj novi članak</h2>
        <p className="text-sm text-white/60 mt-1">
          Popunite osnovne informacije i sadržaj.
        </p>
      </div>

      <form
        onSubmit={handleSubmit(submit)}
        className="p-6 grid grid-cols-1 gap-5"
      >
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          <Controller
            name="title"
            control={control}
            render={({ field }) => (
              <div>
                <Input placeholder="Naslov" {...field} />
                {errors.title && (
                  <p className="text-red-400 text-sm mt-1">
                    {errors.title.message}
                  </p>
                )}
              </div>
            )}
          />

          <Controller
            name="subtitle"
            control={control}
            render={({ field }) => (
              <div>
                <Input placeholder="Podnaslov" {...field} />
                {errors.subtitle && (
                  <p className="text-red-400 text-sm mt-1">
                    {errors.subtitle.message}
                  </p>
                )}
              </div>
            )}
          />
        </div>

        <Controller
          name="category"
          control={control}
          render={({ field }) => (
            <div>
              <CategorySelect
                value={field.value}
                onChange={field.onChange}
                options={[
                  { value: "Kur'an", label: "Kur'an" },
                  { value: "Sunnet", label: "Sunnet" },
                  { value: "Akida", label: "Akida" },
                  { value: "Fikh", label: "Fikh" },
                  { value: "Pobijanja", label: "Pobijanja" },
                ]}
                placeholder="Kategorija"
              />
              {errors.category && (
                <p className="text-red-400 text-sm mt-1">
                  {errors.category.message}
                </p>
              )}
            </div>
          )}
        />

        <Controller
          name="image"
          control={control}
          render={({ field }) => (
            <div>
              <FileInput file={field.value} onChange={field.onChange} />
              {errors.image && (
                <p className="text-red-400 text-sm mt-1">
                  {String(errors.image.message)}
                </p>
              )}
            </div>
          )}
        />

        <Controller
          name="content"
          control={control}
          render={({ field }) => (
            <div>
              <Textarea rows={8} placeholder="Sadržaj članka" {...field} />
              {errors.content && (
                <p className="text-red-400 text-sm mt-1">
                  {errors.content.message}
                </p>
              )}
            </div>
          )}
        />

        <div className="flex items-center justify-end gap-3 pt-2">
          <button
            type="button"
            className="px-4 py-2 rounded-sm bg-white/5 text-white hover:bg-white/10 border border-white/10 transition"
            disabled={isSubmitting}
          >
            Sačuvaj nacrt
          </button>
          <button
            type="submit"
            disabled={isSubmitting}
            className="px-5 py-2.5 rounded-sm font-semibold text-white bg-gradient-to-r from-emerald-600 to-emerald-700 hover:from-emerald-700 hover:to-emerald-800 shadow-lg shadow-emerald-900/20 transition disabled:opacity-60"
          >
            {isSubmitting ? "Slanje…" : "Objavi članak"}
          </button>
        </div>
      </form>

      <LoadingOverlay show={isSubmitting} label="Slanje članka…" />
    </div>
  );
}
