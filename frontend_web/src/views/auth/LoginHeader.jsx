// src/views/auth/LoginHeader.jsx
const LoginHeader = ({
    titulo = 'Inicia sesión',
    subtitulo = 'Accede a tu panel de control',
}) => {
    return (
        <header className="login-header">
            <h2>{titulo}</h2>
            <p>{subtitulo}</p>
        </header>
    )
}

export default LoginHeader
