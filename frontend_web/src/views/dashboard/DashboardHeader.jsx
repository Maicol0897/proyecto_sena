// src/views/dashboard/DashboardHeader.jsx
const DashboardHeader = ({ nombre, fecha }) => {
    return (
        <div>
            <p className="small fw-semibold text-vino-medio mb-1">
                Resumen General
            </p>
            <h1 className="h1 fw-black text-vino-oscuro mb-1">
                Buenos días, {nombre}
            </h1>
            <p className="small text-gris mb-0">
                Visión consolidada de la operación de Coffee Park. · {fecha}
            </p>
        </div>
    )
}

export default DashboardHeader
