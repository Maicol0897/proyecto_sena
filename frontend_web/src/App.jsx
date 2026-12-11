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
    // USUARIO QUE INICIO SESION, NULL SI NO HAY NINGUNO
    const [usuario, setUsuario] = useState(null)

    // LO QUE SE DIBUJA EN PANTALLA
    return (
        <Routes>
            {/* RUTA PRINCIPAL: SI HAY USUARIO MUESTRA EL PANEL, SI NO EL LOGIN */}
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
            {/* PANTALLA DE REGISTRO */}
            <Route path="/registro" element={<RegisterView />} />
            {/* PANTALLA DE RECUPERAR CONTRASENA */}
            <Route path="/recuperar" element={<RecoverView />} />
            {/* CUALQUIER OTRA RUTA VUELVE AL INICIO */}
            <Route path="*" element={<Navigate to="/" />} />
        </Routes>
    )
}

export default App
