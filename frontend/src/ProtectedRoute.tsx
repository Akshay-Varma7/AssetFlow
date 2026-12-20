import { Navigate, Outlet } from 'react-router-dom';
import { useMainContext } from './context';

export default function ProtectedRoute() {
  const { user, loading } = useMainContext();

  if (loading) {
    return <p>Loading...</p>;
  }

  if (!user) {
    return <Navigate to="/signin" replace />;
  }

  return <Outlet />;
}
