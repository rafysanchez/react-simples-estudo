import {
  BrowserRouter as Router,
  Outlet,
  Routes,
  Route,
  Navigate,
} from "react-router-dom";
import { PermissionGuard } from "./components/PermissionGuard";
import { AuthProvider } from "./contexts/AuthContext";
import { ProtectedRoute } from "./components/ProtectedRoute";
import { AppLayout } from "./components/layout/AppLayout";
import { LoginPage } from "./pages/LoginPage";
import { DashboardPage } from "./pages/DashboardPage";
import { UsersPage } from "./pages/UsersPage";
import { UserFormPage } from "./pages/UserFormPage";
import { UserDetailPage } from "./pages/UserDetailPage";
import {
  NotFoundPage,
  OrdersPage,
  ProductsPage,
  ProfilePage,
  ReportsPage,
  SettingsPage,
  UnauthorizedPage,
} from "./pages/StaticPages";

function ProtectedLayout() {
  return (
    <ProtectedRoute>
      <AppLayout />
    </ProtectedRoute>
  );
}

function AdminOnly() {
  return (
    <PermissionGuard allowedRoles={["admin"]}>
      <Outlet />
    </PermissionGuard>
  );
}

function ManagementAccess() {
  return (
    <PermissionGuard allowedRoles={["admin", "manager"]}>
      <Outlet />
    </PermissionGuard>
  );
}

export default function App() {
  return (
    <Router>
      <AuthProvider>
        <Routes>
          <Route path="/login" element={<LoginPage />} />
          <Route element={<ProtectedLayout />}>
            <Route index element={<Navigate to="/dashboard" replace />} />
            <Route path="/dashboard" element={<DashboardPage />} />
            <Route path="/products" element={<ProductsPage />} />
            <Route path="/orders" element={<OrdersPage />} />
            <Route path="/settings" element={<SettingsPage />} />
            <Route path="/profile" element={<ProfilePage />} />
            <Route path="/unauthorized" element={<UnauthorizedPage />} />

            <Route element={<AdminOnly />}>
              <Route path="/users" element={<UsersPage />} />
              <Route path="/users/new" element={<UserFormPage />} />
              <Route path="/users/:id" element={<UserDetailPage />} />
              <Route path="/users/:id/edit" element={<UserFormPage />} />
            </Route>

            <Route element={<ManagementAccess />}>
              <Route path="/reports" element={<ReportsPage />} />
            </Route>

            <Route path="*" element={<NotFoundPage />} />
          </Route>
        </Routes>
      </AuthProvider>
    </Router>
  );
}
