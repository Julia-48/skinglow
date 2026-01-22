import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";
import { AuthProvider, useAuth } from "./context/AuthContext";
import { QuizProvider } from "./context/QuizContext";
import Header from "./components/Header";
import Footer from "./components/Footer";
import AdminDebug from "./components/AdminDebug";
import Home from "./pages/Home";
import Auth from "./pages/Auth";
import Quiz from "./pages/Quiz";
import Results from "./pages/Results";
import Admin from "./pages/Admin";
import "./styles/global.css";
import "./App.css";

// Componente para proteger rotas autenticadas
function ProtectedRoute({ element }) {
  const { isAuthenticated, loading } = useAuth();

  if (loading) {
    return <div style={{ padding: "2rem", textAlign: "center" }}>Carregando...</div>;
  }

  if (!isAuthenticated) {
    return <Navigate to="/login" replace />;
  }

  return element;
}

// Componente para proteger rotas de admin
function AdminRoute({ element }) {
  const { isAuthenticated, loading, isAdmin } = useAuth();

  if (loading) {
    return <div style={{ padding: "2rem", textAlign: "center" }}>Carregando...</div>;
  }

  if (!isAuthenticated || !isAdmin()) {
    return <Navigate to="/" replace />;
  }

  return element;
}

// Componente principal com rotas
function AppRoutes() {
  return (
    <>
      <Header />
      <main>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/login" element={<Auth />} />
          <Route path="/quiz" element={<ProtectedRoute element={<Quiz />} />} />
          <Route path="/results" element={<ProtectedRoute element={<Results />} />} />
          <Route path="/admin" element={<AdminRoute element={<Admin />} />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </main>
      <Footer />
    </>
  );
}

function App() {
  return (
    <Router>
      <AuthProvider>
        <QuizProvider>
          <AppRoutes />
          <AdminDebug />
        </QuizProvider>
      </AuthProvider>
    </Router>
  );
}

export default App;
