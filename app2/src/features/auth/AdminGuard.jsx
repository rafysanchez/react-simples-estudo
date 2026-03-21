import { useEffect, useState } from 'react';
import { Navigate, Outlet, useLocation } from 'react-router-dom';
import { getAdminSession } from './adminSession';

export function AdminGuard() {
  const location = useLocation();
  const [isAdmin, setIsAdmin] = useState(() => getAdminSession());

  useEffect(() => {
    setIsAdmin(getAdminSession());
  }, [location.key]);

  if (!isAdmin) {
    return <Navigate to="/admin/login" replace state={{ from: location }} />;
  }

  return <Outlet />;
}
