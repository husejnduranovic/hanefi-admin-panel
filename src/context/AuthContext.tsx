import React, {
  createContext,
  useContext,
  useEffect,
  useMemo,
  useState,
} from "react";

type Role = "ADMIN" | "EDITOR" | "VIEWER";

type AuthContextType = {
  isAuthenticated: boolean;
  token: string | null;
  login: (email: string, password: string) => Promise<void>;
  register: (
    email: string,
    password: string,
    name?: string,
    role?: Role
  ) => Promise<void>;
  logout: () => void;
  authHeader: () => Record<string, string>;
};

const AuthContext = createContext<AuthContextType | undefined>(undefined);

const API = (import.meta as any)?.env?.VITE_API_URL || "http://localhost:3000";

function decodeExpMs(token: string): number | null {
  try {
    const payload = JSON.parse(atob(token.split(".")[1]));
    return typeof payload.exp === "number" ? payload.exp * 1000 : null;
  } catch {
    return null;
  }
}

export const AuthProvider = ({ children }: { children: React.ReactNode }) => {
  const [token, setToken] = useState<string | null>(() =>
    typeof window !== "undefined" ? localStorage.getItem("token") : null
  );

  useEffect(() => {
    if (typeof window === "undefined") return;
    if (token) localStorage.setItem("token", token);
    else localStorage.removeItem("token");
  }, [token]);

  const isAuthenticated = useMemo(() => {
    if (!token) return false;
    const expMs = decodeExpMs(token);
    return !expMs || expMs > Date.now();
  }, [token]);

  // ---- REAL LOGIN (/auth/login)
  const login = async (email: string, password: string) => {
    const res = await fetch(`${API}/auth/login`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email, password }),
    });
    if (!res.ok) throw new Error(await res.text());
    const { accessToken } = await res.json();
    setToken(accessToken);
  };

  // ---- REGISTER (/auth/register)
  // role je opcionalno; backend podrazumijeva VIEWER/EDITOR po potrebi
  const register = async (
    email: string,
    password: string,
    name?: string,
    role?: Role
  ) => {
    const res = await fetch(`${API}/auth/register`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(
        role ? { email, password, name, role } : { email, password, name }
      ),
    });
    if (!res.ok) throw new Error(await res.text());
    const { accessToken } = await res.json();
    setToken(accessToken); // auto-login nakon registracije
  };

  const logout = () => setToken(null);

  const authHeader = (): Record<string, string> =>
    token ? { Authorization: `Bearer ${token}` } : {};

  const value: AuthContextType = {
    isAuthenticated,
    token,
    login,
    register,
    logout,
    authHeader,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};

export const useAuth = () => {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be used within an AuthProvider");
  return ctx;
};
