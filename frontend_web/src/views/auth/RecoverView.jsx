// src/views/auth/RecoverView.jsx
import { useState } from 'react'
import { Link } from 'react-router-dom'
import AuthSide from './AuthSide'
import AlertMessage from '../common/AlertMessage'
import '../../styles/Auth.css'

const Volver = () => (
    <Link to="/" className="auth-volver d-inline-flex align-items-center gap-2 mb-4">
        <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="m12 19-7-7 7-7" />
            <path d="M19 12H5" />
        </svg>
        <span>Volver al inicio</span>
    </Link>
)

/* Componente */
const RecoverView = () => {
    // paso 1: pedir correo, 2: nueva contraseña, 3: listo
    // EL PASO ACTUAL: 1 PIDE EL CORREO, 2 LA NUEVA CLAVE Y 3 EL EXITO
    const [paso, setPaso] = useState(1)
    const [correo, setCorreo] = useState('')
    const [clave, setClave] = useState('')
    const [confirmar, setConfirmar] = useState('')
    const [error, setError] = useState('')

    // PASO 1: SOLO SIMULA EL ENVIO DEL ENLACE, NO ENVIA CORREO REAL
    const enviarEnlace = (e) => {
        e.preventDefault()
        if (!correo) {
            setError('Escribe tu correo de acceso')
            return
        }
        setError('')
        setPaso(2)
    }

    // PASO 2: REVISA QUE LAS DOS CLAVES SEAN IGUALES, NO CAMBIA NADA EN LA API
    const actualizar = (e) => {
        e.preventDefault()
        if (!clave || clave !== confirmar) {
            setError('Las contraseñas no coinciden')
            return
        }
        setError('')
        setPaso(3)
    }

    return (
        <div className="auth-pantalla">
            <AuthSide />

            <section className="auth-der d-flex align-items-center">
                <div className="auth-caja mx-auto">
                    <Volver />

                    {paso === 1 && (
                        <form onSubmit={enviarEnlace}>
                            <span className="auth-icono-mensaje rounded-4 d-flex align-items-center justify-content-center">
                                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                    <path d="m22 7-8.991 5.727a2 2 0 0 1-2.009 0L2 7" />
                                    <rect x="2" y="4" width="20" height="16" rx="2" />
                                </svg>
                            </span>
                            <h1 className="auth-h1 mb-0">Recuperar contraseña</h1>
                            <p className="auth-descripcion">Enviaremos el enlace a tu correo de recuperación.</p>
                            {error && <AlertMessage type="danger" message={error} />}
                            <label htmlFor="correo" className="auth-label d-block mb-1">Correo de acceso</label>
                            <input
                                type="email"
                                id="correo"
                                className="auth-input-grande"
                                placeholder="correo@ejemplo.com"
                                value={correo}
                                onChange={(e) => setCorreo(e.target.value)}
                            />
                            <button type="submit" className="auth-btn-grande">Enviar enlace</button>
                        </form>
                    )}

                    {paso === 2 && (
                        <form onSubmit={actualizar}>
                            <p className="auth-paso text-uppercase mb-2">Paso 2 de 2</p>
                            <h1 className="auth-h1 mb-0">Nueva contraseña</h1>
                            <p className="auth-descripcion">Crea una nueva contraseña para {correo}.</p>
                            {error && <AlertMessage type="danger" message={error} />}
                            <label htmlFor="clave" className="auth-label d-block mb-1">Nueva contraseña</label>
                            <input
                                type="password"
                                id="clave"
                                className="auth-input-grande"
                                value={clave}
                                onChange={(e) => setClave(e.target.value)}
                            />
                            <label htmlFor="confirmar" className="auth-label d-block mb-1">Confirmar contraseña</label>
                            <input
                                type="password"
                                id="confirmar"
                                className="auth-input-grande"
                                value={confirmar}
                                onChange={(e) => setConfirmar(e.target.value)}
                            />
                            <button type="submit" className="auth-btn-grande">Actualizar contraseña</button>
                        </form>
                    )}

                    {paso === 3 && (
                        <div className="text-center">
                            <span className="auth-icono-exito rounded-circle d-flex align-items-center justify-content-center mx-auto">
                                <svg xmlns="http://www.w3.org/2000/svg" width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                    <circle cx="12" cy="12" r="10" />
                                    <path d="m16 9-5.5 5.5L8 12" />
                                </svg>
                            </span>
                            <h1 className="auth-h1 mb-0">Contraseña actualizada</h1>
                            <p className="auth-descripcion">Ya puedes ingresar con tu nueva contraseña.</p>
                            <Link to="/" className="auth-btn-grande">Iniciar sesión</Link>
                        </div>
                    )}
                </div>
            </section>
        </div>
    )
}

export default RecoverView
