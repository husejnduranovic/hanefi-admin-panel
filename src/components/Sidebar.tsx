import { useState } from "react";
import { useAuth } from "../context/AuthContext";
import {
  FiLogOut,
  FiChevronLeft,
  FiChevronRight,
  FiFilePlus,
  FiList,
  FiLayers,
  FiUser,
} from "react-icons/fi";
import { useNavigate, useLocation } from "react-router-dom";

export default function Sidebar() {
  const [isOpen, setIsOpen] = useState(true);
  const { logout } = useAuth();
  const navigate = useNavigate();
  const { pathname } = useLocation();

  const items = [
    {
      to: "/home/create",
      label: "Kreiraj članak",
      icon: <FiFilePlus size={20} />,
    },
    {
      to: "/home/articles",
      label: "Lista članaka",
      icon: <FiList size={20} />,
    },
    {
      to: "/home/categories",
      label: "Kategorije",
      icon: <FiLayers size={20} />,
    },
    { to: "/home/profile", label: "Profil", icon: <FiUser size={20} /> },
  ];

  return (
    <aside
      className={`${
        isOpen ? "w-64" : "w-14"
      } relative bg-[#0b3d2e] text-white flex flex-col border-r border-white/10 transition-[width] duration-300 overflow-hidden`}
      style={{ willChange: "width" }}
    >
      {/* Toggle */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        aria-label="Toggle sidebar"
        className="absolute -right-3 top-2 z-20 rounded-full p-2 bg-[#0f4a39] border border-white/10 shadow"
      >
        {isOpen ? <FiChevronLeft /> : <FiChevronRight />}
      </button>

      <div className="h-12" />

      {/* Nav */}
      <nav className="flex-1 px-2 space-y-1">
        {items.map((it) => (
          <NavItem
            key={it.to}
            icon={it.icon}
            label={it.label}
            isOpen={isOpen}
            active={pathname.startsWith(it.to)}
            onClick={() => navigate(it.to)}
          />
        ))}
      </nav>

      {/* Logout */}
      <div className="p-2 border-top border-white/10">
        <button
          onClick={() => {
            logout();
            navigate("/login");
          }}
          className="w-full grid grid-cols-[24px_1fr] items-center gap-3 py-2 px-3 rounded hover:bg-[#0f4a39] text-left"
        >
          <FiLogOut size={20} />
          <span
            className={`whitespace-nowrap transition-all duration-200 ${
              isOpen
                ? "opacity-100 translate-x-0"
                : "opacity-0 -translate-x-2 pointer-events-none"
            }`}
          >
            Odjavi se
          </span>
        </button>
      </div>
    </aside>
  );
}

function NavItem({
  icon,
  label,
  isOpen,
  active,
  onClick,
}: {
  icon: React.ReactNode;
  label: string;
  isOpen: boolean;
  active: boolean;
  onClick: () => void;
}) {
  return (
    <button
      onClick={onClick}
      className={`w-full grid grid-cols-[24px_1fr] items-center gap-3 py-2 px-3 rounded text-left transition
                  ${active ? "bg-[#0f4a39]" : "hover:bg-[#0f4a39]"}`}
      aria-current={active ? "page" : undefined}
    >
      {/* left accent when active */}
      <span
        className={`absolute left-0 h-6 w-1 rounded-r ${
          active ? "bg-emerald-400" : "bg-transparent"
        }`}
      />
      {icon}
      <span
        className={`whitespace-nowrap transition-all duration-200 ${
          isOpen
            ? "opacity-100 translate-x-0"
            : "opacity-0 -translate-x-2 pointer-events-none"
        }`}
      >
        {label}
      </span>
    </button>
  );
}
