// src/views/layouts/MainLayout.jsx
import { useState } from 'react'
import Navbar from '../common/Navbar'
import DashboardView from '../dashboard/DashboardView'
import UsersView from '../dashboard/UsersView'

const TITULOS = {
    inicio: 'Inicio',
    usuarios: 'Usuarios',
    compras: 'Compras',
    produccion: 'Producción',
    domicilios: 'Domicilios',
}

/* Componente */
const MainLayout = ({ usuario, onLogout }) => {
    const [seccion, setSeccion] = useState('inicio')

    return (
        <div className="d-flex min-vh-100">
            <Navbar activa={seccion} onCambiar={setSeccion} />

            <div className="panel-colum d-flex flex-column flex-grow-1">
                <header className="panel-barra sticky-top d-flex align-items-center">
                    <div className="d-flex flex-column">
                        <p className="panel-seccion mb-0 fw-semibold text-uppercase">
                            {TITULOS[seccion]}
                        </p>
                        <p className="panel-sede mb-0">
                            {usuario.rol === 'administrador'
                                ? 'Todas las sedes'
                                : usuario.sede}
                        </p>
                    </div>

                    <div className="panel-acciones ms-auto d-flex align-items-center">
                        <span className="pastilla-sincronizado d-inline-flex align-items-center gap-2">
                            <svg
                                xmlns="http://www.w3.org/2000/svg"
                                width="16"
                                height="16"
                                viewBox="0 0 24 24"
                                fill="none"
                                stroke="currentColor"
                                strokeWidth="2"
                                strokeLinecap="round"
                                strokeLinejoin="round"
                            >
                                <path d="M17.5 19H9a7 7 0 1 1 6.71-9h1.79a4.5 4.5 0 1 1 0 9Z" />
                            </svg>
                            Sincronizado
                        </span>

                        <button
                            className="btn-campana position-relative d-flex align-items-center justify-content-center flex-shrink-0"
                            aria-label="Notificaciones"
                        >
                            <svg
                                xmlns="http://www.w3.org/2000/svg"
                                width="24"
                                height="24"
                                viewBox="0 0 24 24"
                                fill="none"
                                stroke="currentColor"
                                strokeWidth="2"
                                strokeLinecap="round"
                                strokeLinejoin="round"
                            >
                                <path d="M10.268 21a2 2 0 0 0 3.464 0" />
                                <path d="M3.262 15.326A1 1 0 0 0 4 17h16a1 1 0 0 0 .74-1.673C19.41 13.956 18 12.499 18 8A6 6 0 0 0 6 8c0 4.499-1.411 5.956-2.738 7.326" />
                            </svg>
                            <span className="campana-contador position-absolute d-flex align-items-center justify-content-center">4</span>
                        </button>

                        <div className="text-end d-none d-md-block">
                            <p className="panel-usuario mb-0">
                                {usuario.nombre}
                            </p>
                            <p className="panel-rol mb-0 text-capitalize">
                                {usuario.rol.replace('_', ' ')}
                            </p>
                        </div>

                        <button
                            className="btn-cerrar-sesion d-flex align-items-center gap-2"
                            onClick={onLogout}
                        >
                            <svg
                                xmlns="http://www.w3.org/2000/svg"
                                width="24"
                                height="24"
                                viewBox="0 0 24 24"
                                fill="none"
                                stroke="currentColor"
                                strokeWidth="2"
                                strokeLinecap="round"
                                strokeLinejoin="round"
                            >
                                <path d="m16 17 5-5-5-5" />
                                <path d="M21 12H9" />
                                <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4" />
                            </svg>
                            <span className="d-none d-sm-inline">
                                Cerrar sesión
                            </span>
                        </button>
                    </div>
                </header>

                <main className="flex-grow-1">
                    {seccion === 'inicio' && (
                        <DashboardView
                            usuario={usuario}
                            onCambiar={setSeccion}
                        />
                    )}
                    {seccion === 'usuarios' && <UsersView />}
                    {seccion !== 'inicio' && seccion !== 'usuarios' && (
                        <p className="p-4">
                            {TITULOS[seccion]}: vista en construcción
                        </p>
                    )}
                </main>
                <footer className="bg-white border-top text-center py-3 small text-gris">
                    BakeAdmin v2.0 · Coffee Park · Operación offline habilitada
                </footer>
            </div>
        </div>
    )
}

export default MainLayout
