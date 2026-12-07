import useEscapeKey from "../../hooks/useEscapeKey";
import closeIcon from "../../images/close.svg";
import "./ImageModal.css";

function ImageModal({ isOpen, image, title, onClose }) {
  useEscapeKey(isOpen, onClose);

  // Cierra la ventana solo si se hace clic en la superposición
  function handleOverlayClick(evt) {
    if (evt.target === evt.currentTarget) {
      onClose();
    }
  }

  return (
    <div
      className={`modal${isOpen ? " modal_opened" : ""}`}
      onMouseDown={handleOverlayClick}
      role="dialog"
      aria-modal="true"
      aria-label={title}
    >
      <figure className="modal__figure">
        <button className="modal__close" type="button" onClick={onClose} aria-label="Cerrar">
          <img src={closeIcon} alt="" />
        </button>
        <img className="modal__image" src={image} alt={title} />
        <figcaption className="modal__caption">{title}</figcaption>
      </figure>
    </div>
  );
}

export default ImageModal;
