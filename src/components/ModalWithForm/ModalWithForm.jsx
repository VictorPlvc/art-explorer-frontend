import useEscapeKey from "../../hooks/useEscapeKey";
import closeIcon from "../../images/close.svg";
import "./ModalWithForm.css";

// Ventana modal genérica: se cierra con la X, el fondo o la tecla Esc
function ModalWithForm({
  isOpen,
  title,
  name,
  submitText,
  isSubmitDisabled,
  serverError,
  footer,
  onClose,
  onSubmit,
  children,
}) {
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
      aria-label={title}
    >
      <div className="modal-form__container">
        <button className="modal-form__close" type="button" onClick={onClose} aria-label="Cerrar">
          <img src={closeIcon} alt="" />
        </button>
        <h2 className="modal-form__title">{title}</h2>
        <form className="modal-form__form" name={name} onSubmit={onSubmit} noValidate>
          {children}
          <span className="modal-form__server-error" role="alert">
            {serverError}
          </span>
          <button className="modal-form__submit" type="submit" disabled={isSubmitDisabled}>
            {submitText}
          </button>
        </form>
        {footer && <div className="modal-form__footer">{footer}</div>}
      </div>
    </div>
  );
}

export default ModalWithForm;
