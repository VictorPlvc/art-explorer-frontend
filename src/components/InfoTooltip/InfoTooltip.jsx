import useEscapeKey from "../../hooks/useEscapeKey";
import closeIcon from "../../images/close.svg";
import "./InfoTooltip.css";

// Mensaje de registro exitoso con acceso directo al inicio de sesión
function InfoTooltip({ isOpen, onClose, onSwitchToLogin }) {
  useEscapeKey(isOpen, onClose);

  function handleOverlayClick(evt) {
    if (evt.target === evt.currentTarget) {
      onClose();
    }
  }

  return (
    <div
      className={`modal-form${isOpen ? " modal-form_opened" : ""}`}
      onMouseDown={handleOverlayClick}
      role="dialog"
      aria-modal="true"
      aria-label="Registro completado"
    >
      <div className="modal-form__container info-tooltip">
        <button className="modal-form__close" type="button" onClick={onClose} aria-label="Cerrar">
          <img src={closeIcon} alt="" />
        </button>
        <h2 className="modal-form__title">¡El registro se ha completado con éxito!</h2>
        <button className="info-tooltip__button" type="button" onClick={onSwitchToLogin}>
          Iniciar sesión
        </button>
      </div>
    </div>
  );
}

export default InfoTooltip;
