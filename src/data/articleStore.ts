import hmbg3 from "../assets/hmbg3.jpg";

export type Article = {
  id: number;
  title: string;
  category: string;
  date: string;
  author: string;
  content?: string;
  excerpt?: string; // ⬅️ novo
  tags?: string[];
  imageUrl?: string;
};
let articles: Article[] = [
  {
    id: 1,
    title: "Propisi o abdestu",
    category: "Taharah",
    date: "2025-08-11",
    author: "Admin",
    content: "Kratak sadržaj…",
    imageUrl: hmbg3,
  },
  {
    id: 2,
    title: "Vakat ikindije (Hanefi)",
    category: "Salah",
    date: "2025-08-10",
    author: "Editor",
    content: "Kratak sadržaj…",
    imageUrl: hmbg3,
  },
  {
    id: 3,
    title: "Putnički namaz (Qasr)",
    category: "Salah",
    date: "2025-08-09",
    author: "Admin",
    content: "Kratak sadržaj…",
    imageUrl: hmbg3,
  },
];

export const getArticleById = (id: number) =>
  articles.find((a) => a.id === id) ?? null;
export const updateArticle = (id: number, patch: Partial<Article>) => {
  const i = articles.findIndex((a) => a.id === id);
  if (i === -1) return null;
  articles[i] = { ...articles[i], ...patch };
  return articles[i];
};
