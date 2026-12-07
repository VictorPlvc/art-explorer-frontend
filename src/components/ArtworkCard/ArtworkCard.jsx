import { Link } from "react-router-dom";
import "./ArtworkCard.css";

function ArtworkCard({ artwork }) {
  return (
    <article className="artwork-card">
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
