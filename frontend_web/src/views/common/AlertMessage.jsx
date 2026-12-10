// src/views/common/AlertMessage.jsx
const AlertMessage = ({ type, message, onClose }) => {
    return (
        <div className={`alert alert-${type}`}>
            <span className="alert-message">{message}</span>
            {onClose && <button onClick={onClose}>×</button>}
        </div>
    )
}

export default AlertMessage
