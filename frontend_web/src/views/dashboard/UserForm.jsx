// src/views/dashboard/UserForm.jsx
// useState GUARDA LO QUE SE ESCRIBE EN EL FORMULARIO
import { useState } from 'react'

// OPCIONES DE LOS SELECT
const ROLES = ['Administrador', 'Gerente de sede', 'Cocinero', 'Mesero', 'Repartidor', 'Cliente']
const SEDES = ['Sin sede', 'Planta de producción', 'Coffee Park Centro', 'Coffee Park Norte']
const DOCUMENTOS = ['CC', 'CE', 'TI', 'PP', 'NIT']

// FORMULARIO EN BLANCO PARA UN USUARIO NUEVO
const VACIO = {
    correo: '',
    password: '',
    correoRecuperacion: '',
    rol: 'Administrador',
    sede: 'Sin sede',
    estado: 'Activo',
    nombres: '',
    apellidos: '',
    tipoDocumento: 'CC',
    documento: '',
    telefono: '',
    direccion: '',
}

/* Componente */
// RECIBE user (SI SE EDITA), error, onSave (GUARDAR) Y onClose (CERRAR)
const UserForm = ({ user, error, onSave, onClose }) => {
    // si llega user estamos editando, si no, creando
    // form GUARDA LO QUE SE ESCRIBE EN CADA CAMPO
    const [form, setForm] = useState(
        user ? { ...VACIO, ...user, nombres: user.nombres ?? user.nombre } : VACIO
    )

    // la sede no aplica para cliente ni administrador
    // ADMINISTRADOR Y CLIENTE NO TIENEN SEDE, POR ESO SE OCULTA EL CAMPO
    const sinSede = form.rol === 'Cliente' || form.rol === 'Administrador'

    // SE EJECUTA CADA VEZ QUE SE ESCRIBE EN UN CAMPO
    const handleChange = (e) => {
        // name ES EL NOMBRE DEL CAMPO Y value LO QUE SE ESCRIBIO
        const { name, value } = e.target
        // COPIA LO ANTERIOR Y CAMBIA SOLO ESE CAMPO
        setForm((prev) => ({ ...prev, [name]: value }))
    }

    // ARMA EL NOMBRE COMPLETO Y ENVIA LOS DATOS A UsersView
    const handleGuardar = () => {
        const nombre = (form.nombres + ' ' + form.apellidos).trim()
        onSave({ ...form, nombre, sede: sinSede ? 'Sin sede' : form.sede })
    }

    // LO QUE SE DIBUJA EN PANTALLA
    return (
        <>
            {/* VENTANA (MODAL) */}
            <div className="modal d-block" tabIndex="-1">
                <div className="modal-dialog modal-dialog-centered ventana-768">
                    <div className="modal-content ventana ventana-alta d-flex flex-column">
                        {/* BOTON X PARA CERRAR */}
                        <button
                            type="button"
                            className="ventana-cerrar d-flex align-items-center justify-content-center p-0"
                            aria-label="Cerrar"
                            onClick={onClose}
                        >
                            <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                <path d="M18 6 6 18" />
                                <path d="m6 6 12 12" />
                            </svg>
                        </button>

                        {/* EL TITULO CAMBIA SEGUN SE CREE O SE EDITE */}
                        <h2 className="ventana-titulo mb-0">{user ? 'Editar usuario' : 'Nuevo usuario'}</h2>

                        {/* ERROR QUE VIENE DEL CONTROLLER O DE LA API */}
                        {error && <div className="alert alert-danger py-2 mb-0">{error}</div>}

                        {/* FORMULARIO: SE GUARDA CON EL BOTON GUARDAR */}
                        <form className="d-flex flex-column gap-4" onSubmit={(e) => e.preventDefault()}>
                            {/* BLOQUE ACCESO */}
                            <div className="caja-seccion">
                                <p className="titulo-seccion">Acceso</p>
                                <div className="row g-3">
                                    <div className="col-12 col-md-6">
                                        <div className="campo d-flex flex-column">
                                            <label className="etiqueta">Correo (login)</label>
                                            {/* CADA CAMPO TIENE value (EL ESTADO) Y onChange (LO ACTUALIZA) */}
                                            <input type="email" name="correo" className="entrada" placeholder="correo@bakeadmin.com" value={form.correo} onChange={handleChange} />
                                        </div>
                                    </div>
                                    <div className="col-12 col-md-6">
                                        <div className="campo d-flex flex-column">
                                            <label className="etiqueta">Contraseña</label>
                                            <input type="password" name="password" className="entrada" placeholder="••••••••" value={form.password} onChange={handleChange} />
                                        </div>
                                    </div>
                                    <div className="col-12 col-md-6">
                                        <div className="campo d-flex flex-column">
                                            <label className="etiqueta">Correo de recuperación</label>
                                            <input type="email" name="correoRecuperacion" className="entrada" placeholder="recuperacion@correo.com" value={form.correoRecuperacion} onChange={handleChange} />
                                        </div>
                                    </div>
                                    <div className="col-12 col-md-6">
                                        <div className="campo d-flex flex-column">
                                            <label className="etiqueta">Rol</label>
                                            <select name="rol" className="entrada" value={form.rol} onChange={handleChange}>
                                                {ROLES.map((r) => (
                                                    <option key={r} value={r}>{r}</option>
                                                ))}
                                            </select>
                                        </div>
                                    </div>
                                    {/* LA SEDE SOLO SE MUESTRA SI EL ROL TIENE SEDE */}
                                    {!sinSede && (
                                        <div className="col-12 col-md-6">
                                            <div className="campo d-flex flex-column">
                                                <label className="etiqueta">Sede</label>
                                                <select name="sede" className="entrada" value={form.sede} onChange={handleChange}>
                                                    {SEDES.map((s) => (
                                                        <option key={s} value={s}>{s}</option>
                                                    ))}
                                                </select>
                                            </div>
                                        </div>
                                    )}
                                    <div className="col-12 col-md-6">
                                        <div className="campo d-flex flex-column">
                                            <label className="etiqueta">Estado</label>
                                            <select name="estado" className="entrada" value={form.estado} onChange={handleChange}>
                                                <option value="Activo">Activo</option>
                                                <option value="Inactivo">Inactivo</option>
                                            </select>
                                        </div>
                                    </div>
                                </div>
                            </div>

                            {/* BLOQUE INFORMACION COMPLEMENTARIA */}
                            <div className="caja-seccion">
                                <p className="titulo-seccion">Información complementaria</p>
                                <div className="row g-3">
                                    <div className="col-12 col-md-6">
                                        <div className="campo d-flex flex-column">
                                            <label className="etiqueta">Nombres</label>
                                            <input type="text" name="nombres" className="entrada" placeholder="Nombres" value={form.nombres} onChange={handleChange} />
                                        </div>
                                    </div>
                                    <div className="col-12 col-md-6">
                                        <div className="campo d-flex flex-column">
                                            <label className="etiqueta">Apellidos</label>
                                            <input type="text" name="apellidos" className="entrada" placeholder="Apellidos" value={form.apellidos} onChange={handleChange} />
                                        </div>
                                    </div>
                                    <div className="col-12 col-md-6">
                                        <div className="campo d-flex flex-column">
                                            <label className="etiqueta">Tipo de documento</label>
                                            <select name="tipoDocumento" className="entrada" value={form.tipoDocumento} onChange={handleChange}>
                                                {DOCUMENTOS.map((d) => (
                                                    <option key={d} value={d}>{d}</option>
                                                ))}
                                            </select>
                                        </div>
                                    </div>
                                    <div className="col-12 col-md-6">
                                        <div className="campo d-flex flex-column">
                                            <label className="etiqueta">Número de documento</label>
                                            <input type="text" name="documento" className="entrada" placeholder="1234567890" value={form.documento} onChange={handleChange} />
                                        </div>
                                    </div>
                                    <div className="col-12 col-md-6">
                                        <div className="campo d-flex flex-column">
                                            <label className="etiqueta">Teléfono</label>
                                            <input type="tel" name="telefono" className="entrada" placeholder="300 000 0000" value={form.telefono} onChange={handleChange} />
                                        </div>
                                    </div>
                                    <div className="col-12 col-md-6">
                                        <div className="campo d-flex flex-column">
                                            <label className="etiqueta">Dirección</label>
                                            <input type="text" name="direccion" className="entrada" placeholder="Dirección" value={form.direccion} onChange={handleChange} />
                                        </div>
                                    </div>
                                </div>
                            </div>

                            {/* AVISO */}
                            <div className="aviso-ambar">
                                Un usuario con operaciones registradas no puede cambiar de sede; cree otro usuario para la nueva sede.
                            </div>
                        </form>

                        {/* BOTONES CANCELAR Y GUARDAR */}
                        <div className="d-flex flex-column-reverse flex-sm-row justify-content-sm-end gap-2">
                            <button type="button" className="btn-cancelar" onClick={onClose}>Cancelar</button>
                            <button type="button" className="btn-primario" onClick={handleGuardar}>Guardar</button>
                        </div>
                    </div>
                </div>
            </div>
            {/* FONDO OSCURO DETRAS DE LA VENTANA */}
            <div className="modal-backdrop show"></div>
        </>
    )
}

// SE EXPORTA PARA USARLO EN UsersView
export default UserForm
