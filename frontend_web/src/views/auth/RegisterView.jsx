// src/views/auth/RegisterView.jsx
import { useState } from 'react'
import { Link } from 'react-router-dom'
import AuthSide from './AuthSide'
import AlertMessage from '../common/AlertMessage'
import useUsers from '../../hooks/useUsers'
import '../../styles/Auth.css'

const VACIO = {
    correo: '',
    password: '',
    correoRecuperacion: '',
    nombres: '',
    apellidos: '',
    tipoDocumento: 'CC',
    documento: '',
    telefono: '',
    direccion: '',
}

/* Componente */
const RegisterView = () => {
    // REUTILIZA LA CREACION DE USUARIOS DEL HOOK
    const { createUser } = useUsers()
    // LO QUE SE ESCRIBE EN EL FORMULARIO
    const [form, setForm] = useState(VACIO)
    const [error, setError] = useState('')
    // TRUE CUANDO LA CUENTA SE CREO BIEN, MUESTRA EL MENSAJE DE EXITO
    const [creada, setCreada] = useState(false)

    const handleChange = (e) => {
        const { name, value } = e.target
        setForm((prev) => ({ ...prev, [name]: value }))
        if (error) setError('')
    }

    // SE EJECUTA AL PRESIONAR CREAR CUENTA
    const handleSubmit = (e) => {
        e.preventDefault()
        if (!form.correo || !form.password || !form.nombres) {
            setError('Completa correo, contraseña y nombre')
            return
        }
        // el cliente nuevo siempre queda con rol Cliente
        // EL CLIENTE NUEVO SIEMPRE QUEDA CON ROL CLIENTE, SIN SEDE Y ACTIVO
        const nuevo = {
            ...form,
            nombre: (form.nombres + ' ' + form.apellidos).trim(),
            rol: 'Cliente',
            sede: 'Sin sede',
            estado: 'Activo',
        }
        // SI SALE BIEN MUESTRA EL EXITO, SI SALE MAL MUESTRA EL ERROR
        createUser(nuevo, () => setCreada(true), (msg) => setError(msg))
    }

    return (
        <div className="auth-pantalla">
            <AuthSide />

            <section className="auth-der d-flex align-items-center">
                <div className="auth-caja mx-auto">
                    {creada ? (
                        <div className="text-center">
                            <span className="auth-icono-exito rounded-circle d-flex align-items-center justify-content-center mx-auto">
                                <svg xmlns="http://www.w3.org/2000/svg" width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                    <circle cx="12" cy="12" r="10" />
                                    <path d="m16 9-5.5 5.5L8 12" />
                                </svg>
                            </span>
                            <h1 className="auth-h1 mb-0">Cuenta creada correctamente</h1>
                            <p className="auth-descripcion">Ya puedes iniciar sesión y pedir a domicilio.</p>
                            <Link to="/" className="auth-btn">Iniciar sesión</Link>
                        </div>
                    ) : (
                        <>
                            <Link to="/" className="auth-volver d-inline-flex align-items-center">VOLVER</Link>
                            <h1 className="auth-h1 mb-0">Crear Cuenta</h1>
                            <p className="auth-descripcion">Regístrate como cliente de Coffee Park</p>

                            {error && <AlertMessage type="danger" message={error} />}

                            <form className="auth-form" onSubmit={handleSubmit}>
                                <section className="auth-seccion">
                                    <h3 className="auth-seccion-titulo">Acceso</h3>
                                    <div className="auth-grilla">
                                        <div className="auth-campo">
                                            <label htmlFor="correo" className="auth-label">Correo</label>
                                            <input type="email" id="correo" name="correo" className="auth-input" value={form.correo} onChange={handleChange} />
                                        </div>
                                        <div className="auth-campo">
                                            <label htmlFor="password" className="auth-label">Contraseña</label>
                                            <input type="password" id="password" name="password" className="auth-input" value={form.password} onChange={handleChange} />
                                        </div>
                                        <div className="auth-campo">
                                            <label htmlFor="correoRecuperacion" className="auth-label">Correo de recuperación</label>
                                            <input type="email" id="correoRecuperacion" name="correoRecuperacion" className="auth-input" value={form.correoRecuperacion} onChange={handleChange} />
                                        </div>
                                    </div>
                                </section>

                                <section className="auth-seccion">
                                    <h3 className="auth-seccion-titulo">Información personal</h3>
                                    <div className="auth-grilla">
                                        <div className="auth-campo">
                                            <label htmlFor="nombres" className="auth-label">Nombres</label>
                                            <input type="text" id="nombres" name="nombres" className="auth-input" value={form.nombres} onChange={handleChange} />
                                        </div>
                                        <div className="auth-campo">
                                            <label htmlFor="apellidos" className="auth-label">Apellidos</label>
                                            <input type="text" id="apellidos" name="apellidos" className="auth-input" value={form.apellidos} onChange={handleChange} />
                                        </div>
                                        <div className="auth-campo">
                                            <label htmlFor="tipoDocumento" className="auth-label">Tipo de documento</label>
                                            <select id="tipoDocumento" name="tipoDocumento" className="auth-input" value={form.tipoDocumento} onChange={handleChange}>
                                                <option value="CC">CC</option>
                                                <option value="CE">CE</option>
                                                <option value="TI">TI</option>
                                                <option value="PP">PP</option>
                                                <option value="NIT">NIT</option>
                                            </select>
                                        </div>
                                        <div className="auth-campo">
                                            <label htmlFor="documento" className="auth-label">Número de documento</label>
                                            <input type="text" id="documento" name="documento" className="auth-input" value={form.documento} onChange={handleChange} />
                                        </div>
                                        <div className="auth-campo">
                                            <label htmlFor="telefono" className="auth-label">Teléfono</label>
                                            <input type="text" id="telefono" name="telefono" className="auth-input" value={form.telefono} onChange={handleChange} />
                                        </div>
                                        <div className="auth-campo auth-ancho-completo">
                                            <label htmlFor="direccion" className="auth-label">Dirección</label>
                                            <input type="text" id="direccion" name="direccion" className="auth-input" value={form.direccion} onChange={handleChange} />
                                        </div>
                                    </div>
                                </section>

                                <button type="submit" className="auth-btn">Crear cuenta</button>
                                <p className="auth-pie-form">
                                    ¿Ya tienes cuenta? <Link to="/" className="auth-enlace">Iniciar sesión</Link>
                                </p>
                            </form>
                        </>
                    )}
                </div>
            </section>
        </div>
    )
}

export default RegisterView
