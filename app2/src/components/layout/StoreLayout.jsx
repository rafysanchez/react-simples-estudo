import { Outlet } from 'react-router-dom';
import { AppNavbar } from './AppNavbar';
import { AppFooter } from './AppFooter';

export function StoreLayout() {
  return (
    <div className="d-flex flex-column min-vh-100">
      <AppNavbar />
      <main className="flex-grow-1">
        <Outlet />
      </main>
      <AppFooter />
    </div>
  );
}
