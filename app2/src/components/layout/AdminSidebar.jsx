import { NavLink } from 'react-router-dom';

const links = [
  { to: '/admin', label: 'Visão Geral', exact: true },
  { to: '/admin/pedidos', label: 'Pedidos' },
  { to: '/admin/produtos', label: 'Produtos' },
  { to: '/admin/clientes', label: 'Clientes' },
];

export function AdminSidebar() {
  return (
    <aside className="bg-white border-end" style={{ minWidth: '220px' }}>
      <div className="p-4 border-bottom">
        <h5 className="mb-0">Admin</h5>
        <small className="text-muted">NutriBalance</small>
      </div>
      <nav className="nav flex-column p-3">
        {links.map((link) => (
          <NavLink
            key={link.to}
            end={link.exact}
            className={({ isActive }) =>
              `nav-link d-flex align-items-center py-2 ${isActive ? 'active text-primary fw-semibold' : 'text-muted'}`
            }
            to={link.to}
          >
            {link.label}
          </NavLink>
        ))}
      </nav>
    </aside>
  );
}
