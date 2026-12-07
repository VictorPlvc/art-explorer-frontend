import { AUTHOR_GITHUB_URL, MET_API_DOCS_URL } from "../../utils/constants";
import "./About.css";

function About() {
  return (
    <section className="about" id="about">
      <div className="about__avatar" aria-hidden="true">
        VP
      </div>
      <div className="about__content">
        <h2 className="about__title">Sobre el autor</h2>
        <p className="about__text">
          Soy Victor Plata, desarrollador web full stack egresado del bootcamp de
          TripleTen. Construí este explorador con React y la API abierta del
          Museo Metropolitano de Arte para practicar el trabajo con datos
          externos, rutas y diseño adaptable.
        </p>
        <p className="about__text">
          Aquí aplico lo aprendido: componentes funcionales, hooks, solicitudes
          asíncronas, manejo de errores y una interfaz que funciona desde 320 px.
        </p>
        <ul className="about__links">
          <li>
            <a
              className="about__link"
              href={AUTHOR_GITHUB_URL}
              target="_blank"
              rel="noopener noreferrer"
            >
              GitHub
            </a>
          </li>
          <li>
            <a
              className="about__link"
              href={MET_API_DOCS_URL}
              target="_blank"
              rel="noopener noreferrer"
            >
              API del Met
            </a>
          </li>
        </ul>
      </div>
    </section>
  );
}

export default About;
