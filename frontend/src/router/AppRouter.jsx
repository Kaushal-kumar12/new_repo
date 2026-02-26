import { Navigate, Route, Routes } from 'react-router-dom';
import LoginPage from '../pages/LoginPage';
import DashboardRouter from '../pages/DashboardRouter';
import { useAuth } from '../contexts/AuthContext';
import ClientGalleryRoute from '../pages/client/ClientGalleryRoute';

function Protected({ children }) {
  const { token } = useAuth();
  if (!token) return <Navigate to="/login" replace />;
  return children;
}

export function AppRouter() {
  return (
    <Routes>
      <Route path="/login" element={<LoginPage />} />
      <Route
        path="/dashboard"
        element={
          <Protected>
            <DashboardRouter />
          </Protected>
        }
      />
      <Route path="/client/gallery/:userId" element={<ClientGalleryRoute />} />
      <Route path="*" element={<Navigate to="/login" replace />} />
    </Routes>
  );
}
