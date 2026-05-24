import { ReactNode } from "react";
import { Navigate, useLocation } from "react-router-dom";
import { Role } from "../types";
import { useAuth } from "../hooks/useAuth";

interface PermissionGuardProps {
  allowedRoles: Role[];
  children: ReactNode;
}

export function PermissionGuard({
  allowedRoles,
  children,
}: PermissionGuardProps) {
  const { hasRole } = useAuth();
  const location = useLocation();

  if (!hasRole(allowedRoles)) {
    return <Navigate to="/unauthorized" replace state={{ from: location }} />;
  }

  return <>{children}</>;
}
