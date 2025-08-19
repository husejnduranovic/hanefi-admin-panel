// src/services/articleService.ts
import { http } from "./http";

export type ArticleDTO = {
  id: string;
  title: string;
  subtitle: string | null;
  excerpt: string | null;
  content: string;
  category: string;
  imageUrl: string | null;
  status: "DRAFT" | "PUBLISHED";
  slug: string;
  createdAt: string;
  updatedAt: string;
  publishedAt: string | null;
  author?: { id: string; name: string | null; email: string };
};

export type UpdateArticlePayload = {
  title?: string;
  subtitle?: string | null;
  category?: string;
  content?: string;
  status?: "DRAFT" | "PUBLISHED";
  image?: File | null; // nova slika ako se mijenja (backend automatski zamijeni i obriše staru)
};

export type CreateArticlePayload = {
  title: string;
  subtitle?: string;
  category: string;
  content: string;
  status?: "DRAFT" | "PUBLISHED"; // optional
  image?: File | null;
};

export type GetArticlesParams = {
  q?: string;
  category?: string;
  page?: number;
  limit?: number;
  sort?: "date" | "title" | "author";
  dir?: "asc" | "desc";
};

export async function postArticle(
  input: CreateArticlePayload,
  signal?: AbortSignal
) {
  const form = new FormData();
  form.append("title", input.title);
  if (input.subtitle) form.append("subtitle", input.subtitle);
  form.append("category", input.category);
  form.append("content", input.content);
  if (input.status) form.append("status", input.status);
  if (input.image) form.append("image", input.image, input.image.name);

  return http.postForm<ArticleDTO>("/articles", form, { signal });
}

export async function getArticles(
  params: GetArticlesParams = {},
  signal?: AbortSignal
) {
  return http.get<{
    items: ArticleDTO[];
    total: number;
    page: number;
    limit: number;
  }>("/articles", { params, signal });
}

export async function getArticleById(id: string, signal?: AbortSignal) {
  return http.get<ArticleDTO>(`/articles/${id}`, { signal });
}

export async function patchArticle(
  id: string,
  input: UpdateArticlePayload,
  signal?: AbortSignal
) {
  const form = new FormData();
  if (input.title !== undefined) form.set("title", input.title);
  if (input.subtitle !== undefined) form.set("subtitle", input.subtitle ?? "");
  if (input.category !== undefined) form.set("category", input.category);
  if (input.content !== undefined) form.set("content", input.content);
  if (input.status !== undefined) form.set("status", input.status);
  if (input.image instanceof File) {
    form.set("image", input.image, input.image.name);
  }
  // NAPOMENA: uklanjanje slike bez uploada nove traži backend flag (npr. clearImage=true)

  return http.patchForm<ArticleDTO>(`/articles/${id}`, form, { signal });
}
