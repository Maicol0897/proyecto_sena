// src/views/dashboard/UserDetails.jsx

/* Componente */
const UserDetails = ({ user, onEdit, onClose }) => {
    return (
        <>
            <div className="modal d-block" tabIndex="-1">
                <div className="modal-dialog modal-dialog-centered">
                    <div className="modal-content ventana">
                        <div className="d-flex justify-content-between mb-3">
                            <h2 className="ventana-titulo mb-0">Detalle del usuario</h2>
                            <button type="button" className="btn-close" aria-label="Cerrar" onClick={onClose} />
                        </div>

                        <p className="detalle-fila"><span>Nombre: </span>{user.nombre}</p>
                        <p className="detalle-fila"><span>Correo: </span>{user.correo}</p>
                        <p className="detalle-fila"><span>Rol: </span>{user.rol}</p>
                        <p className="detalle-fila"><span>Sede: </span>{user.sede}</p>
                        <p className="detalle-fila"><span>Estado: </span>{user.estado}</p>
                        <p className="detalle-fila"><span>Registro: </span>{user.fechaRegistro}</p>

                        <div className="d-flex justify-content-end gap-2 mt-3">
                            <button className="btn-cancelar" onClick={onClose}>Cerrar</button>
                            <button className="btn-primario" onClick={() => onEdit(user)}>Editar</button>
                        </div>
                    </div>
                </div>
            </div>
            <div className="modal-backdrop show"></div>
        </>
    )
}

export default UserDetails
