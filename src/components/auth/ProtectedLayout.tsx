import { Outlet, useLocation } from "react-router-dom";
import Sidebar from "../Sidebar";

const TITLES: Record<string, string> = {
  "/home/create": "Kreiraj članak",
  "/home/articles": "Lista članaka",
  "/home/categories": "Kategorije",
  "/home/profile": "Profil",
};

export default function ProtectedLayout() {
  const { pathname } = useLocation();
  return (
    <div className="min-h-screen w-screen flex bg-[#0f2f26] text-white">
      <Sidebar />
      <main className="flex-1">
        <header className="h-16 px-6 flex items-center justify-between border-b border-white/10">
          <h1 className="text-xl font-semibold">{TITLES[pathname] ?? ""}</h1>
        </header>
        <section className="p-6">
          <Outlet />
        </section>
      </main>
    </div>
  );
}
