import { useEffect, useState } from "react";
import "./Preload.css";

export default function Preload({ nombre = "Pilar" }) {
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    // simulamos 1.8s de carga
    const timer = setTimeout(() => setVisible(false), 1800);
    return () => clearTimeout(timer);
  }, []);

  if (!visible) return null;

  return (
    <div className="preload">
      <h1 className="preload-title">Mis XV {nombre}</h1>
    </div>
  );
}
