// src/views/dashboard/UserDetails.jsx

/* Componente */
// MUESTRA LOS DATOS DEL USUARIO SOLO PARA LEER
const UserDetails = ({ user, onEdit, onClose }) => {
    // LO QUE SE DIBUJA EN PANTALLA
    return (
        <>
            {/* VENTANA DE DETALLE */}
            <div className="modal d-block" tabIndex="-1">
                <div className="modal-dialog modal-dialog-centered">
                    <div className="modal-content ventana">
                        <div className="d-flex justify-content-between mb-3">
                            <h2 className="ventana-titulo mb-0">Detalle del usuario</h2>
                            <button type="button" className="btn-close" aria-label="Cerrar" onClick={onClose} />
                        </div>

                        {/* CADA LINEA MUESTRA UN DATO DEL USUARIO */}
                        <p className="detalle-fila"><span>Nombre: </span>{user.nombre}</p>
                        <p className="detalle-fila"><span>Correo: </span>{user.correo}</p>
                        <p className="detalle-fila"><span>Rol: </span>{user.rol}</p>
                        <p className="detalle-fila"><span>Sede: </span>{user.sede}</p>
                        <p className="detalle-fila"><span>Estado: </span>{user.estado}</p>
                        <p className="detalle-fila"><span>Registro: </span>{user.fechaRegistro}</p>

                        {/* EDITAR ABRE EL FORMULARIO CON ESTOS DATOS */}
                        <div className="d-flex justify-content-end gap-2 mt-3">
                            <button className="btn-cancelar" onClick={onClose}>Cerrar</button>
                            <button className="btn-primario" onClick={() => onEdit(user)}>Editar</button>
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
export default UserDetails
