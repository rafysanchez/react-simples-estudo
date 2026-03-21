import { Routes, Route, Navigate } from 'react-router-dom';
import { StoreLayout } from '../../components/layout/StoreLayout';
import { CatalogPage } from '../../features/products/CatalogPage';
import { ProductDetailPage } from '../../features/products/ProductDetailPage';
import { CartPage } from '../../features/cart/CartPage';
import { CheckoutPage } from '../../features/checkout/CheckoutPage';
import { ConfirmationPage } from '../../features/checkout/ConfirmationPage';
import { AdminLayout } from '../../components/layout/AdminLayout';
import { AdminGuard } from '../../features/auth/AdminGuard';
import { AdminDashboard } from '../../features/dashboard/AdminDashboard';
import { AdminOrdersPage } from '../../features/orders/AdminOrdersPage';
import { AdminProductsPage } from '../../features/products/AdminProductsPage';
import { AdminCustomersPage } from '../../features/customers/AdminCustomersPage';
import { AdminLoginPage } from '../../features/auth/AdminLogin';

export function AppRoutes() {
  return (
    <Routes>
      <Route element={<StoreLayout />}>
        <Route index element={<CatalogPage />} />
        <Route path="produto/:slug" element={<ProductDetailPage />} />
        <Route path="carrinho" element={<CartPage />} />
        <Route path="checkout" element={<CheckoutPage />} />
        <Route path="confirmacao/:orderId" element={<ConfirmationPage />} />
        <Route path="admin/login" element={<AdminLoginPage />} />
      </Route>

      <Route path="admin" element={<AdminGuard />}>
        <Route element={<AdminLayout />}>
          <Route index element={<AdminDashboard />} />
          <Route path="pedidos" element={<AdminOrdersPage />} />
          <Route path="produtos" element={<AdminProductsPage />} />
          <Route path="clientes" element={<AdminCustomersPage />} />
        </Route>
      </Route>

      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}
