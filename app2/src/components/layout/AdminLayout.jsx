import { Outlet, useNavigate } from 'react-router-dom';
import { AdminSidebar } from './AdminSidebar';
import { setAdminSession } from '../../features/auth/adminSession';

export function AdminLayout() {
  const navigate = useNavigate();

  const handleLogout = () => {
    setAdminSession(false);
    navigate('/admin/login', { replace: true });
  };

  return (
    <div className="d-flex" style={{ minHeight: '100vh', background: '#f8f9fa' }}>
      <AdminSidebar />
      <main className="flex-grow-1">
        <header className="bg-white border-bottom py-3 px-4 d-flex justify-content-between align-items-center">
          <h1 className="h4 mb-0">Painel Administrativo</h1>
          <button type="button" className="btn btn-outline-secondary btn-sm" onClick={handleLogout}>
            Sair
          </button>
        </header>
        <div className="container-fluid py-4">
          <Outlet />
        </div>
      </main>
    </div>
  );
}
