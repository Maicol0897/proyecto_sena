// src/App.jsx
import { useState } from 'react'
import './App.css'
import './styles/common.css'
import LoginView from './views/auth/LoginView'
import MainLayout from './views/layouts/MainLayout'

function App() {
  const [usuario, setUsuario] = useState(null)

  return (
    <div>
      {usuario ? (
        <MainLayout usuario={usuario} onLogout={() => setUsuario(null)} />
      ) : (
        <LoginView onLogin={setUsuario} />
      )}
    </div>
  )
}

export default App