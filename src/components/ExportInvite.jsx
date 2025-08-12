// src/components/ExportInvite.jsx
import { toPng } from "html-to-image";

export default function ExportInvite() {
  const handleExport = async () => {
    const node = document.getElementById("tarjeta");
    if (!node) return;

    // Opcional: ocultar elementos flotantes (música, etc.) antes de exportar
    node.classList.add("exporting");

    // Ajustá resolución final (ancho x alto). 1080 de ancho es ideal para móvil.
    const width = 1080;
    const scale = width / node.clientWidth;
    const height = Math.round(node.clientHeight * scale);

    try {
      const dataUrl = await toPng(node, {
        cacheBust: true,
        pixelRatio: 2, // más nítido
        width,
        height,
        style: {
          transform: `scale(${scale})`,
          transformOrigin: "top left",
          width: `${node.clientWidth}px`,
          height: `${node.clientHeight}px`,
        },
      });

      // Descargar archivo
      const a = document.createElement("a");
      a.href = dataUrl;
      a.download = "invitacion.jpg"; // Aunque es PNG, WhatsApp lo maneja bien. Si querés .png, cambialo.
      a.click();
    } finally {
      node.classList.remove("exporting");
    }
  };

  return (
    <div style={{ textAlign: "center", margin: "16px 0" }}>
      <button onClick={handleExport} className="btn">
        DESCARGAR INVITACION DE PILAR
      </button>
    </div>
  );
}
