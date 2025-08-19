import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import { BrowserRouter, Navigate, Route, Routes } from "react-router-dom";
import LoginPage from "./pages/auth/Login.tsx";
import RegisterPage from "./pages/auth/Register.tsx";
import { AuthProvider } from "./context/AuthContext.tsx";
import ArticleDetails from "./pages/article/ArticleDetails.tsx";
import ArticleEdit from "./pages/article/ArticleEdit.tsx";
import HomeCreate from "./pages/article/ArticleCreate.tsx";
import HomeArticles from "./pages/article/Articles.tsx";
import ProtectedRoute from "./components/auth/ProtectedRoute.tsx";
import ProtectedLayout from "./components/auth/ProtectedLayout.tsx";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import GuestRoute from "./components/auth/GuestRoute.tsx";
import NotFoundRedirect from "./components/auth/NotFoundRediret.tsx";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <BrowserRouter>
      <AuthProvider>
        <Routes>
          {/* root → login (ako je guest) ili home (ako je već logovan) */}
          <Route path="/" element={<Navigate to="/login" replace />} />

          {/* Guest-only rute */}
          <Route
            path="/login"
            element={
              <GuestRoute>
                <LoginPage />
              </GuestRoute>
            }
          />
          <Route
            path="/register"
            element={
              <GuestRoute>
                <RegisterPage />
              </GuestRoute>
            }
          />

          {/* Protected rute */}
          <Route
            element={
              <ProtectedRoute>
                <ProtectedLayout />
              </ProtectedRoute>
            }
          >
            <Route
              path="/home"
              element={<Navigate to="/home/create" replace />}
            />
            <Route path="/home/create" element={<HomeCreate />} />
            <Route path="/home/articles" element={<HomeArticles />} />
            <Route path="/home/categories" element={<div>Kategorije…</div>} />
            <Route path="/home/profile" element={<div>Profil…</div>} />

            {/* detalji/uredi članka takođe zaštićeno */}
            <Route path="/articles/:id" element={<ArticleDetails />} />
            <Route path="/articles/:id/edit" element={<ArticleEdit />} />
          </Route>

          {/* fallback: sve ostalo */}
          <Route path="*" element={<NotFoundRedirect />} />
        </Routes>
      </AuthProvider>
    </BrowserRouter>
    <ToastContainer position="top-right" autoClose={2500} newestOnTop />
  </StrictMode>
);
