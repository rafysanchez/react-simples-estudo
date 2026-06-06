import { useState } from 'react'

export default function Login({ onSuccess }) {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [remember, setRemember] = useState(false)
  const [message, setMessage] = useState('')

  function handleSubmit(event) {
    event.preventDefault()
    // Mocked login: just show a message
    setMessage(`Bem-vindo, ${email || 'usuário'}! (login simulado)`) // no-op auth
    if (onSuccess) {
      setTimeout(() => onSuccess({ email, remember }), 500)
    }
  }

  return (
    <div className="login-container">
      <div className="login-card">
        <h1 className="login-title">Entrar</h1>
        <p className="login-subtitle">Use qualquer email e senha (tela simulada)</p>

        <form className="login-form" onSubmit={handleSubmit}>
          <label className="login-label" htmlFor="email">Email</label>
          <input
            id="email"
            type="email"
            className="login-input"
            placeholder="voce@exemplo.com"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />

          <label className="login-label" htmlFor="password">Senha</label>
          <input
            id="password"
            type="password"
            className="login-input"
            placeholder="••••••••"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />

          <div className="login-row">
            <label className="remember">
              <input
                type="checkbox"
                checked={remember}
                onChange={(e) => setRemember(e.target.checked)}
              />
              Lembrar de mim
            </label>
            <button className="link-button" type="button">Esqueci a senha</button>
          </div>

          <button className="login-button" type="submit">Entrar</button>
        </form>

        {message && <p className="login-message">{message}</p>}

        <p className="signup">
          Não tem conta? <button className="link-button" type="button">Cadastre-se</button>
        </p>
      </div>
    </div>
  )
}

