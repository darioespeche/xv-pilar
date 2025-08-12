import { FaGlassCheers } from "react-icons/fa";
import "./EventInfo.css";

export default function EventInfo() {
  return (
    <section className="event-info">
      {/* Icono */}
      <div className="event-icon">
        <FaGlassCheers />
      </div>

      {/* Título */}
      <h2 className="event-title">Fiesta</h2>

      {/* Datos */}
      <p className="event-place">
        <strong>Salon de Fiestas XXXXXX</strong>
      </p>
      <p className="event-date">Domingo 31 de agosto</p>
      <p className="event-time">Hora: 21:00 hs.</p>
      <p className="event-address">Av. XXX, Santiago del Estero.</p>

      {/* Botón */}
      <a
        className="event-btn"
        href="https://maps.google.com"
        target="_blank"
        rel="noopener noreferrer"
      >
        Ver mapa
      </a>
    </section>
  );
}
