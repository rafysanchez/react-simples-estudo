import { useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { useCart } from '../../features/cart/CartContext';

export function AppNavbar() {
  const [expanded, setExpanded] = useState(false);
  const { items } = useCart();
  const cartCount = items.reduce((sum, item) => sum + item.qty, 0);

  return (
    <nav className="navbar navbar-expand-lg navbar-light bg-light border-bottom" aria-label="Barra de navegação principal">
      <div className="container">
        <Link className="navbar-brand fw-bold" to="/">
          NutriBalance
        </Link>
        <button
          className="navbar-toggler"
          type="button"
          aria-label="Abrir navegação"
          onClick={() => setExpanded((value) => !value)}
          aria-expanded={expanded}
        >
          <span className="navbar-toggler-icon" />
        </button>
        <div className={`collapse navbar-collapse${expanded ? ' show' : ''}`}>
          <ul className="navbar-nav me-auto mb-2 mb-lg-0">
            <li className="nav-item">
              <NavLink className="nav-link" to="/" end onClick={() => setExpanded(false)}>
                Loja
              </NavLink>
            </li>
            <li className="nav-item">
              <NavLink className="nav-link" to="/admin" onClick={() => setExpanded(false)}>
                Dashboard
              </NavLink>
            </li>
          </ul>
          <div className="d-flex align-items-center gap-3">
            <NavLink className="btn btn-outline-secondary" to="/admin/login" onClick={() => setExpanded(false)}>
              Login Admin
            </NavLink>
            <NavLink
              className="btn btn-primary position-relative"
              to="/carrinho"
              aria-label={`Abrir carrinho com ${cartCount} itens`}
              onClick={() => setExpanded(false)}
            >
              Carrinho
              <span className="badge bg-dark text-white position-absolute top-0 start-100 translate-middle rounded-pill">
                {cartCount}
              </span>
            </NavLink>
          </div>
        </div>
      </div>
    </nav>
  );
}
