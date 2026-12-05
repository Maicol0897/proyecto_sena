// src/views/dashboard/DashboardStats.jsx
const DashboardStats = ({ tarjetas }) => {
    return (
        <div className="row g-3">
            {tarjetas.map((t) => (
                <div key={t.id} className="col-12 col-sm-6 col-xl-3">
                    <div className="card bg-white border rounded-4">
                        <div className="card-body d-flex justify-content-between align-items-start gap-3">
                            <div>
                                <p className="text-gris fs-6">{t.titulo}</p>
                                <h2 className="fs-3">{t.valor}</h2>
                            </div>
                            <div className="icono-tarjeta bg-acento text-vino rounded-4 d-flex align-items-center justify-content-center flex-shrink-0">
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
                                >
                                    {t.icono}
                                </svg>
                            </div>
                        </div>
                    </div>
                </div>
            ))}
        </div>
    )
}

export default DashboardStats
