import { useState } from "react";
import { toPng } from "html-to-image";
import "./CTA.css";
import {
  FaDownload,
  FaWhatsapp,
  FaGift,
  FaCopy,
  FaCheck,
} from "react-icons/fa";

export default function CTA({
  phone = "5493855555555",
  waText = "¡Hola! Confirmo mi asistencia a los XV de Pilar ✨",
  bank = {
    /* ... */
  },
}) {
  const [copied, setCopied] = useState("");

  const waHref = `https://wa.me/${phone}?text=${encodeURIComponent(waText)}`;

  const copy = async (txt, key) => {
    /* ... igual que ahora */
  };

  const exportInvite = async () => {
    const node = document.getElementById("tarjeta");
    if (!node) return;
    const dataUrl = await toPng(node, { cacheBust: true, pixelRatio: 2 });
    const a = document.createElement("a");
    a.href = dataUrl;
    a.download = "invitacion.jpg";
    a.click();
  };

  return (
    <section className="cta">
      <div className="cta-grid">
        {/* Confirmar asistencia */}
        <article className="card">
          <div className="card-icon">
            <FaWhatsapp />
          </div>
          <h3 className="card-title">Confirmar asistencia</h3>
          <p className="card-text">
            Tu confirmación nos ayuda a organizar todo mejor.
          </p>
          <a
            className="btn btn-wa"
            href={waHref}
            target="_blank"
            rel="noopener noreferrer"
          >
            Confirmar por WhatsApp
          </a>
        </article>

        {/* Regalo / Datos bancarios */}
        <article className="card">
          <div className="card-icon">
            <FaGift />
          </div>
          <h3 className="card-title">Regalo</h3>
          <p className="card-text">{bank.nota}</p>

          <div className="bank">
            <div className="bank-row">
              <span className="bank-label">Alias</span>
              <span className="bank-value">{bank.alias}</span>
              <button
                className="copy"
                onClick={() => copy(bank.alias, "alias")}
              >
                {copied === "alias" ? <FaCheck /> : <FaCopy />}
              </button>
            </div>

            <div className="bank-row">
              <span className="bank-label">CBU</span>
              <span className="bank-value">{bank.cbu}</span>
              <button className="copy" onClick={() => copy(bank.cbu, "cbu")}>
                {copied === "cbu" ? <FaCheck /> : <FaCopy />}
              </button>
            </div>

            <div className="bank-row">
              <span className="bank-label">Titular</span>
              <span className="bank-value">{bank.titular}</span>
            </div>

            <div className="bank-row">
              <span className="bank-label">Banco</span>
              <span className="bank-value">{bank.banco}</span>
            </div>
          </div>
        </article>
        {/* Descargar invitación */}
        <article className="card">
          <div className="card-icon">
            <FaDownload />
          </div>
          <h3 className="card-title">Descargar invitación</h3>
          <p className="card-text">
            Guardá la tarjeta para compartirla con quien quieras.
          </p>
          <button className="btn" onClick={exportInvite}>
            Descargar
          </button>
        </article>
      </div>
    </section>
  );
}
