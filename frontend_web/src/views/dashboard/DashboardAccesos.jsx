// src/views/dashboard/DashboardAccesos.jsx
const DashboardAccesos = ({ accesos, onIr }) => {
    return (
        <div className="card bg-white border rounded-4 h-100">
            <div className="card-body p-3 p-md-4 d-flex flex-column gap-3">
                <p className="card-title mb-0">Accesos rápidos</p>
                <div className="d-flex flex-column gap-3">
                    {accesos.map((a) => (
                        <button
                            className="btn btn-light bg-white border rounded-4 text-dark p-3 d-flex align-items-center justify-content-between gap-2 w-100"
                            key={a.id} onClick={() => onIr(a.id)}
                        >
                            <div className="d-flex align-items-center gap-2">
                                <svg
                                    xmlns="http://www.w3.org/2000/svg"
                                    width="20"
                                    height="20"
                                    viewBox="0 0 24 24"
                                    fill="none"
                                    stroke="currentColor"
                                    strokeWidth="2"
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                    className="flex-shrink-0"
                                >
                                    {a.icono}
                                </svg>
                                <span className="fw-normal">{a.texto}</span>
                            </div>
                            <div>
                                <svg
                                    xmlns="http://www.w3.org/2000/svg"
                                    width="20"
                                    height="20"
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
                            </div>
                        </button>
                    ))}
                </div>
            </div>
        </div>
    )
}

export default DashboardAccesos
