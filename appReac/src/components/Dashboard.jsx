import { useState } from 'react'
import Home from './dashboard/Home'
import Reports from './dashboard/Reports'
import Settings from './dashboard/Settings'

export default function Dashboard({ user, onLogout }) {
  const [activeTab, setActiveTab] = useState('home')

  function renderBody() {
    if (activeTab === 'reports') return <Reports />
    if (activeTab === 'settings') return <Settings />
    return <Home />
  }

  return (
    <div className="dashboard">
      <header className="dash-header">
        <div className="dash-header-content">
          <div className="dash-brand">
            <h1 className="dash-title">Dashboard</h1>
            <span className="dash-user">{user.email}</span>
          </div>
          <nav className="dash-nav">
            <button className={"tab-btn" + (activeTab === 'home' ? ' active' : '')} onClick={() => setActiveTab('home')}>Início</button>
            <button className={"tab-btn" + (activeTab === 'reports' ? ' active' : '')} onClick={() => setActiveTab('reports')}>Relatórios</button>
            <button className={"tab-btn" + (activeTab === 'settings' ? ' active' : '')} onClick={() => setActiveTab('settings')}>Configurações</button>
            <button className="tab-btn logout-btn" onClick={onLogout}>Sair</button>
          </nav>
        </div>
      </header>

      <main className="dash-body">
        <div className="dash-body-inner">
          {renderBody()}
        </div>
      </main>

      <footer className="dash-footer">
        <div className="dash-footer-content">
          <span>© {new Date().getFullYear()} Demo App</span>
          <span>v0.1.0</span>
        </div>
      </footer>
    </div>
  )
}

