import { useState } from 'react'
import './App.css'
import Login from './components/Login'
import Dashboard from './components/Dashboard'

const LOCAL_SESSION_KEY = 'appreac.localSession'
const TEMP_SESSION_KEY = 'appreac.tempSession'

function readStoredSession() {
  const storedSession =
    window.localStorage.getItem(LOCAL_SESSION_KEY) ??
    window.sessionStorage.getItem(TEMP_SESSION_KEY)

  if (!storedSession) {
    return null
  }

  try {
    return JSON.parse(storedSession)
  } catch {
    window.localStorage.removeItem(LOCAL_SESSION_KEY)
    window.sessionStorage.removeItem(TEMP_SESSION_KEY)
    return null
  }
}

function persistSession(session) {
  window.localStorage.removeItem(LOCAL_SESSION_KEY)
  window.sessionStorage.removeItem(TEMP_SESSION_KEY)

  const storage = session.remember ? window.localStorage : window.sessionStorage
  const key = session.remember ? LOCAL_SESSION_KEY : TEMP_SESSION_KEY

  storage.setItem(key, JSON.stringify(session))
}

function App() {
  const [session, setSession] = useState(() => readStoredSession())

  function handleLogin(nextSession) {
    persistSession(nextSession)
    setSession(nextSession)
  }

  function handleLogout() {
    window.localStorage.removeItem(LOCAL_SESSION_KEY)
    window.sessionStorage.removeItem(TEMP_SESSION_KEY)
    setSession(null)
  }

  if (!session) {
    return <Login onSuccess={handleLogin} />
  }

  return <Dashboard user={session} onLogout={handleLogout} />
}

export default App
