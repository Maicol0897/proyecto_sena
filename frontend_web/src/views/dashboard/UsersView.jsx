// src/views/dashboard/UsersView.jsx
import { useState } from 'react'
import useUsers from '../../hooks/useUsers'
import AlertMessage from '../common/AlertMessage'
import UserForm from './UserForm'
import UserDetails from './UserDetails'
import '../../styles/Users.css'

// NOMBRES DE LAS PESTANAS
const PESTANAS = ['Usuarios', 'Roles y permisos', 'Sedes']

/* Componente */
// VISTA PRINCIPAL DEL MODULO USUARIOS
const UsersView = () => {
    // TRAE LOS USUARIOS Y LAS ACCIONES DEL HOOK
    const { users, loading, error, createUser, updateUser, deleteUser } = useUsers()

    // TEXTO ESCRITO EN EL BUSCADOR
    const [busqueda, setBusqueda] = useState('')
    // VALORES SELECCIONADOS EN LOS FILTROS
    const [filtroRol, setFiltroRol] = useState('')
    const [filtroSede, setFiltroSede] = useState('')
    const [filtroEstado, setFiltroEstado] = useState('')
    // PESTANA QUE SE ESTA VIENDO
    const [pestana, setPestana] = useState('Usuarios')
    // MENSAJE DE EXITO O ERROR QUE SE MUESTRA ARRIBA DE LA TABLA
    const [mensaje, setMensaje] = useState(null)
    // ERROR QUE SE MUESTRA DENTRO DEL FORMULARIO
    const [errorForm, setErrorForm] = useState(null)
    // TRUE CUANDO EL FORMULARIO ESTA ABIERTO
    const [formAbierto, setFormAbierto] = useState(false)
    // USUARIO QUE SE ESTA EDITANDO, NULL SI ES UNO NUEVO
    const [editando, setEditando] = useState(null)
    // USUARIO QUE SE ESTA VIENDO EN EL DETALLE
    const [viendo, setViendo] = useState(null)

    // filtros de la tabla
    // DEJA SOLO LOS USUARIOS QUE COINCIDEN CON EL BUSCADOR Y LOS FILTROS
    const filtrados = users.filter((u) => {
        const texto = busqueda.toLowerCase()
        // BUSCA EL TEXTO EN NOMBRE O CORREO SIN IMPORTAR MAYUSCULAS
        const coincide = u.nombre.toLowerCase().includes(texto) || u.correo.toLowerCase().includes(texto)
        // SI NO HAY FILTRO PASAN TODOS
        const rolOk = filtroRol === '' || u.rol === filtroRol
        const sedeOk = filtroSede === '' || u.sede === filtroSede
        const estadoOk = filtroEstado === '' || u.estado === filtroEstado
        // EL USUARIO SE MUESTRA SOLO SI CUMPLE TODO
        return coincide && rolOk && sedeOk && estadoOk
    })

    // LISTAS PARA LOS FILTROS
    const roles = ['Administrador', 'Gerente de sede', 'Cocinero', 'Mesero', 'Repartidor', 'Cliente']
    const sedes = ['Sin sede', 'Planta de producción', 'Coffee Park Centro', 'Coffee Park Norte']

    // ABRE EL FORMULARIO VACIO PARA CREAR
    const abrirNuevo = () => {
        setEditando(null)
        setErrorForm(null)
        setFormAbierto(true)
    }

    // ABRE EL FORMULARIO CON LOS DATOS DEL USUARIO
    const abrirEditar = (user) => {
        setViendo(null)
        setEditando(user)
        setErrorForm(null)
        setFormAbierto(true)
    }

    // CIERRA EL FORMULARIO
    const cerrarForm = () => {
        setFormAbierto(false)
        setEditando(null)
    }

    // SE EJECUTA AL PRESIONAR GUARDAR EN EL FORMULARIO
    const guardar = (data) => {
        const onError = (msg) => setErrorForm(msg)

        // SI HAY UN USUARIO EDITANDO SE ACTUALIZA, SI NO SE CREA
        if (editando) {
            updateUser(editando.id, data, () => {
                setMensaje({ type: 'success', text: 'Usuario actualizado' })
                cerrarForm()
            }, onError)
        } else {
            createUser(data, () => {
                setMensaje({ type: 'success', text: 'Usuario creado' })
                cerrarForm()
            }, onError)
        }
    }

    // DESACTIVAR O ACTIVAR: CAMBIA SOLO EL CAMPO ESTADO CON UN PUT
    const cambiarEstado = (user) => {
        // SI ESTA ACTIVO PASA A INACTIVO Y AL REVES
        const nuevo = user.estado === 'Activo' ? 'Inactivo' : 'Activo'
        updateUser(user.id, { ...user, estado: nuevo },
            () => setMensaje({ type: 'success', text: 'Estado actualizado' }),
            (msg) => setMensaje({ type: 'danger', text: msg }))
    }

    // PREGUNTA ANTES DE BORRAR Y LUEGO LLAMA A deleteUser
    const eliminar = (user) => {
        // SI SE CANCELA NO SE BORRA NADA
        if (!window.confirm('¿Eliminar a ' + user.nombre + '?')) return
        deleteUser(user.id,
            () => setMensaje({ type: 'success', text: 'Usuario eliminado' }),
            (msg) => setMensaje({ type: 'danger', text: msg }))
    }

    // LO QUE SE DIBUJA EN PANTALLA
    return (
        <div className="p-4">
            <div className="cont-int mx-auto">
                {/* MIGAS DE PAN */}
                <p className="text mb-3">Inicio<span className="mx-1">/</span>Usuarios</p>

                {/* TITULO, DESCRIPCION Y BOTON NUEVO USUARIO */}
                <div className="d-flex flex-column gap-3 flex-sm-row justify-content-sm-between align-items-sm-end">
                    <div className="d-flex flex-column">
                        <h1 className="titulo-usuarios mb-0">Usuarios y seguridad</h1>
                        <p className="subtitulo-usuarios mt-1 mb-0">Administra accesos, permisos y sedes de Coffee Park.</p>
                    </div>
                    {/* ABRE EL FORMULARIO VACIO PARA CREAR */}
                    <button className="btn-nuevo-usuario d-inline-flex align-items-center justify-content-center gap-2" onClick={abrirNuevo}>
                        <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                            <path d="M5 12h14" />
                            <path d="M12 5v14" />
                        </svg>
                        Nuevo usuario
                    </button>
                </div>

                <div className="d-flex flex-column gap-2 mt-4">
                    {/* BARRA DE PESTANAS */}
                    <div className="barra-pestana align-self-start mw-100 d-flex flex-wrap p-1 rounded-4 bg-white">
                        {PESTANAS.map((p) => (
                            <button
                                key={p}
                                type="button"
                                className={pestana === p ? 'active' : ''}
                                onClick={() => setPestana(p)}
                            >
                                {p}
                            </button>
                        ))}
                    </div>

                    <div className="tab-content">
                        {/* LAS PESTANAS ROLES Y SEDES ESTAN EN CONSTRUCCION */}
                        {pestana !== 'Usuarios' && <p>{pestana}: vista en construcción</p>}

                        {pestana === 'Usuarios' && (
                            <>
                                {/* MENSAJE DE EXITO O ERROR */}
                                {mensaje && (
                                    <AlertMessage type={mensaje.type} message={mensaje.text} onClose={() => setMensaje(null)} />
                                )}

                                {/* TARJETA LISTA DE USUARIOS */}
                                <div className="tarjeta-usuarios bg-white rounded-4 d-flex flex-column gap-4">
                                    <div className="encabezado-usuarios d-grid align-items-center justify-content-between">
                                        <p className="titulo-usuarios-tarjeta fw-medium mb-0">Lista de usuarios</p>
                                    </div>

                                    <div className="tarjeta-contenido d-flex flex-column gap-3">
                                        {/* BUSCADOR Y FILTROS */}
                                        <div className="filtros-usuarios d-grid">
                                            {/* BUSCADOR CON LUPA, ESCRIBE EN EL ESTADO busqueda */}
                                            <div className="buscador position-relative">
                                                <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                                    <circle cx="11" cy="11" r="8" />
                                                    <path d="m21 21-4.3-4.3" />
                                                </svg>
                                                <input
                                                    type="text"
                                                    className="entrada"
                                                    placeholder="Buscar por nombre o correo…"
                                                    value={busqueda}
                                                    onChange={(e) => setBusqueda(e.target.value)}
                                                />
                                            </div>
                                            {/* FILTROS POR ROL, SEDE Y ESTADO */}
                                            <select className="entrada" value={filtroRol} onChange={(e) => setFiltroRol(e.target.value)}>
                                                <option value="">Todos los roles</option>
                                                {roles.map((r) => (
                                                    <option key={r} value={r}>{r}</option>
                                                ))}
                                            </select>
                                            <select className="entrada" value={filtroSede} onChange={(e) => setFiltroSede(e.target.value)}>
                                                <option value="">Todas las sedes</option>
                                                {sedes.map((s) => (
                                                    <option key={s} value={s}>{s}</option>
                                                ))}
                                            </select>
                                            <select className="entrada" value={filtroEstado} onChange={(e) => setFiltroEstado(e.target.value)}>
                                                <option value="">Todos</option>
                                                <option value="Activo">Activo</option>
                                                <option value="Inactivo">Inactivo</option>
                                            </select>
                                        </div>

                                        {/* MENSAJES DE CARGA Y DE ERROR */}
                                        {loading && <p className="mb-0">Cargando usuarios...</p>}
                                        {error && <AlertMessage type="danger" message={error} />}

                                        {/* TABLA DE USUARIOS */}
                                        {!loading && !error && (
                                            <div className="contenedor-tabla rounded-4 overflow-x-auto">
                                                <table className="tabla-contenido tabla-usuarios w-100">
                                                    {/* ENCABEZADOS DE LAS COLUMNAS */}
                                                    <thead>
                                                        <tr className="fw-medium text-nowrap align-middle">
                                                            <th>Nombre completo</th>
                                                            <th>Correo</th>
                                                            <th>Rol</th>
                                                            <th>Sede</th>
                                                            <th>Estado</th>
                                                            <th>Acciones</th>
                                                        </tr>
                                                    </thead>
                                                    <tbody>
                                                        {/* UNA FILA POR CADA USUARIO, key IDENTIFICA CADA FILA */}
                                                        {filtrados.map((u) => (
                                                            <tr key={u.id}>
                                                                <td>{u.nombre}</td>
                                                                <td>{u.correo}</td>
                                                                <td>{u.rol}</td>
                                                                <td>{u.sede}</td>
                                                                <td>
                                                                    {/* INSIGNIA VERDE SI ESTA ACTIVO Y GRIS SI ESTA INACTIVO */}
                                                                    <span className={u.estado === 'Activo' ? 'estado-activo' : 'estado-inactivo'}>
                                                                        {u.estado}
                                                                    </span>
                                                                </td>
                                                                <td className="text-end">
                                                                    {/* BOTONES DE ACCION: VER, EDITAR, DESACTIVAR Y ELIMINAR */}
                                                                    <button className="btn-fantasma" onClick={() => setViendo(u)}>Ver</button>
                                                                    <button className="btn-fantasma" onClick={() => abrirEditar(u)}>Editar</button>
                                                                    <button className="btn-fantasma btn-fantasma-peligro" onClick={() => cambiarEstado(u)}>
                                                                        {u.estado === 'Activo' ? 'Desactivar' : 'Activar'}
                                                                    </button>
                                                                    <button className="btn-fantasma btn-fantasma-peligro" onClick={() => eliminar(u)}>
                                                                        Eliminar
                                                                    </button>
                                                                </td>
                                                            </tr>
                                                        ))}
                                                        {/* SI NO HAY RESULTADOS MUESTRA ESTA FILA */}
                                                        {filtrados.length === 0 && (
                                                            <tr>
                                                                <td colSpan="6" className="text-center">No hay usuarios</td>
                                                            </tr>
                                                        )}
                                                    </tbody>
                                                </table>
                                            </div>
                                        )}

                                        {/* CONTADOR Y PAGINACION */}
                                        <div className="pie-tabla d-flex justify-content-between align-items-center">
                                            <span>Mostrando {filtrados.length} de {users.length}</span>
                                            <div className="d-flex gap-1">
                                                <button className="btn-pagina" disabled aria-label="Anterior">‹</button>
                                                <button className="btn-pagina btn-pagina-activa">1</button>
                                                <button className="btn-pagina" disabled aria-label="Siguiente">›</button>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </>
                        )}
                    </div>
                </div>
            </div>

            {/* FORMULARIO: SOLO SE DIBUJA CUANDO formAbierto ES TRUE */}
            {formAbierto && (
                <UserForm user={editando} error={errorForm} onSave={guardar} onClose={cerrarForm} />
            )}
            {/* DETALLE DEL USUARIO SELECCIONADO */}
            {viendo && <UserDetails user={viendo} onEdit={abrirEditar} onClose={() => setViendo(null)} />}
        </div>
    )
}

// SE EXPORTA PARA USARLO EN MainLayout
export default UsersView
