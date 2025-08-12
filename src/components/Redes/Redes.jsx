import "./Redes.css";
import { FaMusic, FaInstagram } from "react-icons/fa";

export default function Redes({
  sugerenciasUrl = "mailto:tuemail@ejemplo.com?subject=Sugerencia%20de%20canci%C3%B3n%20para%20los%2015&body=Tema:%20%0AArtista:%20",
  hashtag = "XV_Pilar",
}) {
  const igLink = `https://www.instagram.com/explore/tags/${encodeURIComponent(
    hashtag
  )}/`;

  return (
    <section className="redes">
      {/* Sugerir canción */}
      <div className="card">
        <div className="icon">
          <FaMusic />
        </div>
        <h3 className="title">¿Qué canción no puede faltar en la fiesta?</h3>
        <a
          className="btn"
          href={sugerenciasUrl}
          target="_blank"
          rel="noopener noreferrer"
        >
          Sugerir canción
        </a>
      </div>

      {/* Hashtag / Instagram */}
      <div className="card">
        <div className="icon">
          <FaInstagram />
        </div>
        <div className="hash">#{hashtag}</div>
        <p className="hint">¡Usalo para el contenido que subas a las redes!</p>
        <a
          className="btn"
          href={igLink}
          target="_blank"
          rel="noopener noreferrer"
        >
          Ver en Instagram
        </a>
      </div>
    </section>
  );
}
