import { useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { setAdminSession } from './adminSession';

export function AdminLoginPage() {
  const [password, setPassword] = useState('');
  const [error, setError] = useState(null);
  const navigate = useNavigate();
  const location = useLocation();

  const handleSubmit = (event) => {
    event.preventDefault();
    if (password === 'admin123') {
      setAdminSession(true);
      const redirect = location.state?.from?.pathname || '/admin';
      navigate(redirect, { replace: true });
    } else {
      setError('Senha inválida. Use admin123 para acessar o ambiente demo.');
    }
  };

  return (
    <section className="container py-5" aria-labelledby="admin-login-title">
      <div className="row justify-content-center">
        <div className="col-md-6 col-lg-4">
          <div className="card shadow-sm">
            <div className="card-body">
              <h1 id="admin-login-title" className="h4 mb-3">
                Acesso Administrativo
              </h1>
              <p className="text-muted">Use a senha demo <code>admin123</code> para entrar.</p>
              <form className="d-flex flex-column gap-3" onSubmit={handleSubmit}>
                <div>
                  <label htmlFor="admin-password" className="form-label">
                    Senha
                  </label>
                  <input
                    id="admin-password"
                    type="password"
                    className="form-control"
                    placeholder="Digite a senha"
                    value={password}
                    onChange={(event) => setPassword(event.target.value)}
                    required
                  />
                </div>
                {error && <div className="alert alert-danger" role="alert">{error}</div>}
                <button type="submit" className="btn btn-primary">
                  Entrar
                </button>
              </form>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
