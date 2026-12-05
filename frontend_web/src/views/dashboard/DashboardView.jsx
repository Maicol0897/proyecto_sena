// src/views/dashboard/DashboardView.jsx
import '../../styles/Dashboard.css'
import DashboardHeader from './DashboardHeader'
import DashboardStats from './DashboardStats'
import DashboardAlertas from './DashboardAlertas'
import DashboardAccesos from './DashboardAccesos'

const TARJETAS = [
    {
        id: 1,
        titulo: 'Usuarios activos',
        valor: 28,
        icono: (
            <>
                <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
                <path d="M16 3.128a4 4 0 0 1 0 7.744" />
                <path d="M22 21v-2a4 4 0 0 0-3-3.87" />
                <circle cx="9" cy="7" r="4" />
            </>
        ),
    },
    {
        id: 2,
        titulo: 'Alertas de inventario',
        valor: 4,
        icono: (
            <>
                <path d="m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3" />
                <path d="M12 9v4" />
                <path d="M12 17h.01" />
            </>
        ),
    },
    {
        id: 3,
        titulo: 'Pedidos en curso',
        valor: 12,
        icono: (
            <>
                <path d="M14 18V6a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2v11a1 1 0 0 0 1 1h2" />
                <path d="M15 18H9" />
                <path d="M19 18h2a1 1 0 0 0 1-1v-3.65a1 1 0 0 0-.22-.624l-3.48-4.35A1 1 0 0 0 17.52 8H14" />
                <circle cx="17" cy="18" r="2" />
                <circle cx="7" cy="18" r="2" />
            </>
        ),
    },
    {
        id: 4,
        titulo: 'Pendientes de factura',
        valor: 3,
        icono: (
            <>
                <circle cx="12" cy="12" r="10" />
                <path d="M12 6v6l4-2" />
            </>
        ),
    },
]

const ALERTAS = [
    {
        id: 1,
        texto: 'Harina de trigo está bajo el mínimo en Coffee Park Centro',
        boton: 'Revisar inventario',
        icono: (
            <>
                <path d="m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3" />
                <path d="M12 9v4" />
                <path d="M12 17h.01" />
            </>
        ),
    },
    {
        id: 2,
        texto: 'La orden OC-2026-0039 está pendiente de factura',
        boton: 'Ir a facturación',
        icono: (
            <>
                <path d="M6 22a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h8a2.4 2.4 0 0 1 1.704.706l3.588 3.588A2.4 2.4 0 0 1 20 8v12a2 2 0 0 1-2 2z" />
                <path d="M14 2v5a1 1 0 0 0 1 1h5" />
                <path d="M10 9H8" />
                <path d="M16 13H8" />
                <path d="M16 17H8" />
            </>
        ),
    },
    {
        id: 3,
        texto: 'El traslado TR-2026-0088 está en tránsito',
        boton: 'Ver traslado',
        icono: (
            <>
                <path d="M14 18V6a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2v11a1 1 0 0 0 1 1h2" />
                <path d="M15 18H9" />
                <path d="M19 18h2a1 1 0 0 0 1-1v-3.65a1 1 0 0 0-.22-.624l-3.48-4.35A1 1 0 0 0 17.52 8H14" />
                <circle cx="17" cy="18" r="2" />
                <circle cx="7" cy="18" r="2" />
            </>
        ),
    },
]

const ACCESOS = [
    {
        id: 'usuarios',
        texto: 'Gestionar usuarios',
        icono: (
            <>
                <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
                <path d="M16 3.128a4 4 0 0 1 0 7.744" />
                <path d="M22 21v-2a4 4 0 0 0-3-3.87" />
                <circle cx="9" cy="7" r="4" />
            </>
        ),
    },
    {
        id: 'compras',
        texto: 'Revisar compras',
        icono: (
            <>
                <circle cx="8" cy="21" r="1" />
                <circle cx="19" cy="21" r="1" />
                <path d="M2.05 2.05h2l2.66 12.42a2 2 0 0 0 2 1.58h9.78a2 2 0 0 0 1.95-1.57l1.65-7.43H5.12" />
            </>
        ),
    },
    {
        id: 'produccion',
        texto: 'Ir a producción',
        icono: (
            <>
                <path d="M17 21a1 1 0 0 0 1-1v-5.35c0-.457.316-.844.727-1.041a4 4 0 0 0-2.134-7.589 5 5 0 0 0-9.186 0 4 4 0 0 0-2.134 7.588c.411.198.727.585.727 1.041V20a1 1 0 0 0 1 1Z" />
                <path d="M6 17h12" />
            </>
        ),
    },
    {
        id: 'domicilios',
        texto: 'Ver domicilios',
        icono: (
            <>
                <path d="M14 18V6a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2v11a1 1 0 0 0 1 1h2" />
                <path d="M15 18H9" />
                <path d="M19 18h2a1 1 0 0 0 1-1v-3.65a1 1 0 0 0-.22-.624l-3.48-4.35A1 1 0 0 0 17.52 8H14" />
                <circle cx="17" cy="18" r="2" />
                <circle cx="7" cy="18" r="2" />
            </>
        ),
    },
]

const DashboardView = ({ usuario, onCambiar }) => {
    const hoy = new Date().toLocaleDateString('es-CO')

    return (
        <div className="contenido-interno mx-auto d-flex flex-column gap-4 py-4 px-3 px-md-4">
            <nav aria-label="breadcrumb">
                <ol className="migas breadcrumb mb-0">
                    <li className="breadcrumb-item">Inicio</li>
                    <li className="breadcrumb-item active">Menú</li>
                </ol>
            </nav>

            <DashboardHeader nombre={usuario.nombre} fecha={hoy} />
            <DashboardStats tarjetas={TARJETAS} />
            <div className="row g-3">
                <div className="col-12 col-lg-7">
                    <DashboardAlertas alertas={ALERTAS} />
                </div>
                <div className="col-12 col-lg-5">
                    <DashboardAccesos accesos={ACCESOS} onIr={onCambiar}/>
                </div>
            </div>
        </div>
    )
}

export default DashboardView
