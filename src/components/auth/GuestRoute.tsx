import { Navigate, useLocation } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";
import type { JSX } from "react";

export default function GuestRoute({ children }: { children: JSX.Element }) {
  const { isAuthenticated } = useAuth();
  const location = useLocation();

  if (isAuthenticated) {
    // vrati na stranicu s koje je došao ili na /home
    const to = (location.state as any)?.from?.pathname ?? "/home";
    return <Navigate to={to} replace />;
  }
  return children;
}
