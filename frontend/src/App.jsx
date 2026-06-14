import { Navigate, Route, BrowserRouter as Router, Routes } from "react-router-dom";
import { AuthProvider, useAuth } from "./context/AuthContext";
import Navbar from "./components/Navbar";
import LoginPage from "./pages/LoginPage";
import BoardPage from "./pages/BoardPage";

// affiche la navbar + la page demandee, mais seulement si l'utilisateur est connecte
function ProtectedLayout({ children }) {
  const { token, loading } = useAuth();

  if (loading) return <div className="page-loading">Chargement...</div>;
  if (!token) return <Navigate to="/login" replace />;

  return (
    <>
      <Navbar />
      <main className="page-content">{children}</main>
    </>
  );
}

function AppRoutes() {
  const { token, loading } = useAuth();

  return (
    <Routes>
      <Route
        path="/login"
        element={!loading && token ? <Navigate to="/board" replace /> : <LoginPage />}
      />
      <Route
        path="/board"
        element={
          <ProtectedLayout>
            <BoardPage />
          </ProtectedLayout>
        }
      />
      <Route path="*" element={<Navigate to="/board" replace />} />
    </Routes>
  );
}

export default function App() {
  return (
    <Router>
      <AuthProvider>
        <AppRoutes />
      </AuthProvider>
    </Router>
  );
}
