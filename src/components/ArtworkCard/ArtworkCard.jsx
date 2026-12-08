import { Link } from "react-router-dom";
import bookmarkIcon from "../../images/bookmark.svg";
import bookmarkFilledIcon from "../../images/bookmark-filled.svg";
import trashIcon from "../../images/trash.svg";
import "./ArtworkCard.css";

// variant "search": botón para guardar; variant "saved": palabra clave y papelera
function ArtworkCard({ artwork, variant = "search", isSaved = false, onSave, onDelete }) {
  const isSavedVariant = variant === "saved";

  return (
    <article className="artwork-card">
      {isSavedVariant && <span className="artwork-card__keyword">{artwork.keyword}</span>}

      {isSavedVariant ? (
        <button
          className="artwork-card__action"
          type="button"
          onClick={() => onDelete(artwork)}
          aria-label="Eliminar de guardadas"
        >
          <img src={trashIcon} alt="" />
        </button>
      ) : (
        <button
          className={`artwork-card__action${isSaved ? " artwork-card__action_active" : ""}`}
          type="button"
          onClick={() => onSave(artwork)}
          aria-label={isSaved ? "Quitar de guardadas" : "Guardar obra"}
        >
          <img src={isSaved ? bookmarkFilledIcon : bookmarkIcon} alt="" />
        </button>
      )}

      <Link className="artwork-card__link" to={`/obra/${artwork.id}`}>
        <img
          className="artwork-card__image"
          src={artwork.image}
          alt={`${artwork.title}, de ${artwork.artist}`}
          loading="lazy"
        />
        <div className="artwork-card__info">
          <h3 className="artwork-card__title">{artwork.title}</h3>
          <p className="artwork-card__artist">{artwork.artist}</p>
          {artwork.date && <p className="artwork-card__date">{artwork.date}</p>}
        </div>
      </Link>
    </article>
  );
}

export default ArtworkCard;
