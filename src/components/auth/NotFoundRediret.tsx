import { Navigate } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";

export default function NotFoundRedirect() {
  const { isAuthenticated } = useAuth();
  return <Navigate to={isAuthenticated ? "/home" : "/login"} replace />;
}
