import { useContext } from "react";
import { NavLink } from "react-router-dom";
import CurrentUserContext from "../../contexts/CurrentUserContext";
import "./Navigation.css";

function getLinkClassName({ isActive }) {
  return `navigation__link${isActive ? " navigation__link_active" : ""}`;
}

function Navigation({ isLoggedIn, onLoginClick, onSignOut }) {
  const currentUser = useContext(CurrentUserContext);

  return (
    <nav className="navigation" aria-label="Navegación principal">
      <ul className="navigation__list">
        <li>
          <NavLink className={getLinkClassName} to="/" end>
            Buscar
          </NavLink>
        </li>
        {isLoggedIn && (
          <li>
            <NavLink className={getLinkClassName} to="/guardadas">
              Obras guardadas
            </NavLink>
          </li>
        )}
        <li>
          {isLoggedIn ? (
            <button className="navigation__button" type="button" onClick={onSignOut}>
              Cerrar sesión ({currentUser?.name})
            </button>
          ) : (
            <button className="navigation__button" type="button" onClick={onLoginClick}>
              Iniciar sesión
            </button>
          )}
        </li>
      </ul>
    </nav>
  );
}

export default Navigation;
