import { Navigate, useLocation } from 'react-router-dom';

import { PageLoader } from '../../components/ui/PageLoader';
import { getDashboardPath } from './authService';
import { useAuth } from './useAuth';

export function GuestOnlyRoute({ children }) {
  const { status, user } = useAuth();

  if (status === 'loading') {
    return <PageLoader label="Restoring your secure session" />;
  }

  if (user) {
    return <Navigate replace to={getDashboardPath(user.role)} />;
  }

  return children;
}

export function ProtectedRoute({ children, allowedRoles }) {
  const { status, user } = useAuth();
  const location = useLocation();

  if (status === 'loading') {
    return <PageLoader label="Loading dashboard access" />;
  }

  if (!user) {
    return <Navigate replace state={{ from: location }} to="/login" />;
  }

  if (allowedRoles && !allowedRoles.includes(user.role)) {
    return <Navigate replace to={getDashboardPath(user.role)} />;
  }

  return children;
}
