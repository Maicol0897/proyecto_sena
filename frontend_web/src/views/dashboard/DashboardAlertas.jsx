// src/views/dashboard/DashboardAlertas.jsx
const DashboardAlertas = ({ alertas }) => {
    return (
        <div className="card bg-white border rounded-4 h-100">
            <div className="card-body p-3 p-md-4 d-flex flex-column gap-3">
                <p className="card-title mb-0">Alertas y pendientes</p>
                <div className="d-flex flex-column gap-3">
                    {alertas.map((a) => (
                        <div
                            key={a.id}
                            className="card bg-white border rounded-4"
                        >
                            <div className="card-body d-flex flex-wrap align-items-center justify-content-between gap-2 p-3">
                                <div className="d-flex align-items-center gap-2">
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
                                        className="text-vino flex-shrink-0"
                                    >
                                        {a.icono}
                                    </svg>
                                    <p className="mb-0">{a.texto}</p>
                                </div>
                                <button className="btn btn-light border btn-sm rounded-3 d-inline-flex align-items-center gap-2">
                                    {a.boton}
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
                                    className="flex-shrink-0"
                                >
                                    <path d="M5 12h14" />
                                    <path d="m12 5 7 7-7 7" />
                                </svg>
                                </button>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    )
}

export default DashboardAlertas
