// src/App.jsx
// UPDATED: Ajout route /etudiants pour la User Story "Étudier"
import { BrowserRouter, Routes, Route, Navigate, Link } from 'react-router-dom';
import Login from './pages/Login.jsx';
import Proposition from './pages/Proposition.jsx';
import Etudiants from './components/Etudiants.jsx';
import { useAuthState } from './hooks/useAuthState.js';

function ProtectedRoute({ children }) {
  const { user, loading } = useAuthState();
  if (loading) return <p>Chargement...</p>;
  return user ? children : <Navigate to="/login" />;
}

function Dashboard() {
  return (
    <div data-prop-test-id="dashboard">
      <h1>Dashboard</h1>
      <nav>
        <Link to="/etudiants">Gérer les étudiants</Link>
      </nav>
    </div>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/login" element={<Login />} />
        <Route
          path="/dashboard"
          element={
            <ProtectedRoute>
              <Dashboard />
            </ProtectedRoute>
          }
        />
        <Route
          path="/etudiants"
          element={
            <ProtectedRoute>
              <Etudiants />
            </ProtectedRoute>
          }
        />
        <Route
          path="/propositions/:propositionId"
          element={
            <ProtectedRoute>
              <Proposition />
            </ProtectedRoute>
          }
        />
        <Route path="*" element={<Navigate to="/login" />} />
      </Routes>
    </BrowserRouter>
  );
}
