import { NavLink } from "react-router-dom";
import "./Navigation.css";

function getLinkClassName({ isActive }) {
  return `navigation__link${isActive ? " navigation__link_active" : ""}`;
}

function Navigation() {
  return (
    <nav className="navigation" aria-label="Navegación principal">
      <ul className="navigation__list">
        <li>
          <NavLink className={getLinkClassName} to="/" end>
            Buscar
          </NavLink>
        </li>
        <li>
          <a className="navigation__link" href="/#about">
            Sobre mí
          </a>
        </li>
      </ul>
    </nav>
  );
}

export default Navigation;
