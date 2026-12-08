// src/App.jsx
import { useState } from 'react'
import { Routes, Route, Navigate } from 'react-router-dom'
import './App.css'
import './styles/common.css'
import LoginView from './views/auth/LoginView'
import RegisterView from './views/auth/RegisterView'
import RecoverView from './views/auth/RecoverView'
import MainLayout from './views/layouts/MainLayout'

function App() {
    const [usuario, setUsuario] = useState(null)

    return (
        <Routes>
            <Route
                path="/"
                element={
                    usuario ? (
                        <MainLayout usuario={usuario} onLogout={() => setUsuario(null)} />
                    ) : (
                        <LoginView onLogin={setUsuario} />
                    )
                }
            />
            <Route path="/registro" element={<RegisterView />} />
            <Route path="/recuperar" element={<RecoverView />} />
            <Route path="*" element={<Navigate to="/" />} />
        </Routes>
    )
}

export default App
