// src/views/auth/AuthSide.jsx

/* Panel izquierdo de registro y recuperar */
const AuthSide = () => {
    return (
        <section className="auth-izq d-none d-lg-flex flex-column justify-content-between position-relative overflow-hidden">
            <div className="auth-bola-a position-absolute rounded-circle"></div>
            <div className="auth-bola-b position-absolute rounded-circle"></div>

            <div className="position-relative d-flex align-items-center gap-3">
                <img src="/img/logo.png" alt="logo BakeAdmin" className="auth-logo" />
                <div>
                    <p className="auth-nombre mb-0">BakeAdmin</p>
                    <p className="auth-eslogan mb-0">Coffee Park</p>
                </div>
            </div>

            <div className="auth-mensaje my-auto position-relative">
                <p className="auth-etiqueta text-uppercase mb-3">Gestión operativa</p>
                <h2 className="auth-titulo mb-0">
                    <span className="d-block">TU PANADERÍA,</span>
                    <span className="auth-titulo-2 d-block">TU CONTROL.</span>
                </h2>
                <p className="auth-texto mt-4 mb-0">
                    Gestiona producción, pedidos, domicilios y compras desde un solo lugar.
                </p>
            </div>

            <p className="auth-pie position-relative mb-0">Coffee Park · Colombia</p>
        </section>
    )
}

export default AuthSide
