// src/views/auth/LoginFooter.jsx
import { Link } from 'react-router-dom'

const LoginFooter = ({
    emailDemo = 'duberney.soto@coffeepark.com',
    passwordDemo = 'Admin123*',
}) => {
    return (
        <footer className="login-footer">
            <p className="demo-credentials texto-gris">
                <strong>Usuario de prueba:</strong> {emailDemo}
                <br />
                <strong>Contraseña:</strong> {passwordDemo}
            </p>

            <p className="m-0 texto-gris">
                ¿Eres cliente nuevo?{' '}
                <Link to="/registro" className="btn-secundary-custom">
                    Regístrate aquí
                </Link>
            </p>

            <div className="divider">
                <span>o continúa sin cuenta</span>
            </div>

            <Link to="/menu" className="btn-secondary-custom">
                <span>☕</span> Ver menú y Realizar Pedidos (sin cuenta)
            </Link>
        </footer>
    )
}

export default LoginFooter
