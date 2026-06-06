export default function Settings() {
  return (
    <div style={{ display: 'grid', gap: 12 }}>
      <h2 style={{ margin: 0 }}>Configurações</h2>
      <label className="remember">
        <input type="checkbox" defaultChecked /> Notificações por email
      </label>
      <label className="remember">
        <input type="checkbox" /> Tema escuro
      </label>
    </div>
  )
}


