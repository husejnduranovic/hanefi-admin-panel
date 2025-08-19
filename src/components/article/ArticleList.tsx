import { useMemo, useState } from "react";
import {
  FiChevronUp,
  FiChevronDown,
  FiEdit2,
  FiExternalLink,
  FiSearch,
  FiX,
} from "react-icons/fi";
import { useNavigate } from "react-router-dom";
import CategorySelect from "../CategorySelect";

type UiArticle = {
  id: number | string;
  title: string;
  category: string;
  date: string; // ti u tabeli prikazuješ string
  author: string; // backend ga zasad nema -> stavit ćemo "—"
  imageUrl?: string;
};

type SortKey = keyof Pick<UiArticle, "title" | "category" | "date" | "author">;
type SortState = { key: SortKey; dir: "asc" | "desc" };

export default function ArticleList({ items }: { items: UiArticle[] }) {
  const navigate = useNavigate();

  // filters
  const [q, setQ] = useState("");
  const [cat, setCat] = useState<string>("");

  // sort
  const [sort, setSort] = useState<SortState>({ key: "date", dir: "desc" });

  const categories = useMemo(
    () =>
      Array.from(new Set(items.map((i) => i.category))).map((c) => ({
        value: c,
        label: c,
      })),
    [items]
  );

  const filtered = useMemo(() => {
    const term = q.trim().toLowerCase();
    return items.filter((i) => {
      const matchesCat = cat ? i.category === cat : true;
      const matchesQ =
        !term ||
        i.title.toLowerCase().includes(term) ||
        i.author.toLowerCase().includes(term) ||
        i.category.toLowerCase().includes(term);
      return matchesCat && matchesQ;
    });
  }, [items, q, cat]);

  const sorted = useMemo(() => {
    const arr = [...filtered];
    arr.sort((a, b) => {
      const vA = a[sort.key];
      const vB = b[sort.key];
      if (sort.key === "date") {
        const dA = new Date(vA).getTime();
        const dB = new Date(vB).getTime();
        return sort.dir === "asc" ? dA - dB : dB - dA;
      }
      const sA = String(vA).toLowerCase();
      const sB = String(vB).toLowerCase();
      if (sA < sB) return sort.dir === "asc" ? -1 : 1;
      if (sA > sB) return sort.dir === "asc" ? 1 : -1;
      return 0;
    });
    return arr;
  }, [filtered, sort]);

  const toggleSort = (key: SortKey) =>
    setSort((prev) =>
      prev.key === key
        ? { key, dir: prev.dir === "asc" ? "desc" : "asc" }
        : { key, dir: "asc" }
    );

  const SortIcon = ({ col }: { col: SortKey }) =>
    sort.key === col ? (
      sort.dir === "asc" ? (
        <FiChevronUp />
      ) : (
        <FiChevronDown />
      )
    ) : null;

  const clearFilters = () => {
    setQ("");
    setCat("");
  };

  return (
    <div className="rounded-2xl bg-white/5 backdrop-blur-xl border border-white/10 shadow-xl overflow-hidden">
      {/* Toolbar */}
      <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between p-4 border-b border-white/10">
        {/* Search */}
        <div className="relative w-full md:max-w-md">
          <FiSearch className="absolute left-3 top-1/2 -translate-y-1/2 text-white/60" />
          <input
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder="Pretraga (naslov, autor, kategorija)…"
            className="w-full pl-10 pr-10 py-2.5 rounded-xl bg-white/10 text-white
                       placeholder-white/50 ring-1 ring-white/10 focus:ring-2 focus:ring-emerald-500/60 outline-none"
          />
          {q && (
            <button
              onClick={() => setQ("")}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-white/70 hover:text-white"
              title="Ukloni pretragu"
            >
              <FiX />
            </button>
          )}
        </div>

        {/* Category filter + Clear */}
        <div className="flex items-center gap-2">
          <div className="w-56">
            <CategorySelect
              value={cat}
              onChange={setCat}
              options={categories}
              placeholder="Filtriraj po kategoriji"
            />
          </div>
          {(q || cat) && (
            <button
              onClick={clearFilters}
              className="px-3 py-2 rounded-lg bg-white/8 hover:bg-white/12 ring-1 ring-white/10 transition"
            >
              Reset
            </button>
          )}
        </div>
      </div>

      {/* Table */}
      <div className="overflow-x-auto">
        <table className="w-full text-left">
          <thead className="text-white/70 text-sm bg-white/5">
            <tr className="border-b border-white/10">
              <th className="py-3 px-4">#</th>
              <th
                className="py-3 px-4 cursor-pointer select-none"
                onClick={() => toggleSort("title")}
              >
                <div className="flex items-center gap-2">
                  Naslov <SortIcon col="title" />
                </div>
              </th>
              <th
                className="py-3 px-4 cursor-pointer select-none"
                onClick={() => toggleSort("category")}
              >
                <div className="flex items-center gap-2">
                  Kategorija <SortIcon col="category" />
                </div>
              </th>
              <th
                className="py-3 px-4 cursor-pointer select-none"
                onClick={() => toggleSort("date")}
              >
                <div className="flex items-center gap-2">
                  Datum <SortIcon col="date" />
                </div>
              </th>
              <th
                className="py-3 px-4 cursor-pointer select-none"
                onClick={() => toggleSort("author")}
              >
                <div className="flex items-center gap-2">
                  Autor <SortIcon col="author" />
                </div>
              </th>
              <th className="py-3 px-4 text-right">Akcije</th>
            </tr>
          </thead>
          <tbody className="text-white/90">
            {sorted.map((a, idx) => (
              <tr
                key={a.id}
                className="border-b border-white/5 hover:bg-white/5 transition"
              >
                <td className="py-3 px-4">{idx + 1}</td>
                <td className="py-3 px-4">{a.title}</td>
                <td className="py-3 px-4">{a.category}</td>
                <td className="py-3 px-4">{a.date}</td>
                <td className="py-3 px-4">{a.author}</td>
                <td className="py-3 px-4">
                  <div className="flex items-center justify-end gap-2">
                    <button
                      onClick={() => navigate(`/articles/${a.id}`)}
                      className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-white/8 hover:bg-white/12 ring-1 ring-white/10 transition"
                      title="Otvori"
                    >
                      <FiExternalLink />{" "}
                      <span className="hidden sm:inline">Otvori</span>
                    </button>
                    <button
                      onClick={() => navigate(`/articles/${a.id}/edit`)}
                      className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-emerald-600/80 hover:bg-emerald-600 text-white transition"
                      title="Uredi"
                    >
                      <FiEdit2 />{" "}
                      <span className="hidden sm:inline">Uredi</span>
                    </button>
                  </div>
                </td>
              </tr>
            ))}
            {sorted.length === 0 && (
              <tr>
                <td className="py-6 px-4 text-white/60" colSpan={6}>
                  Nema rezultata.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
