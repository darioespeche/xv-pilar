import { useEffect, useRef, useState } from "react";
import "./Gallery.css";

export default function Gallery({
  images = [
    "/photo1.jpg",
    "/photo2.jpg",
    "/photo3.jpg",
    "/photo4.jpg",
    "/photo5.jpg",
    "/photo6.jpg",
  ],
  autoplay = true,
  interval = 4500,
}) {
  const [i, setI] = useState(0);
  const trackRef = useRef(null);
  const touch = useRef({ x: 0, y: 0, dragging: false });

  const go = (n) => setI((p) => (n + images.length) % images.length);
  const next = () => go(i + 1);
  const prev = () => go(i - 1);

  // teclado
  useEffect(() => {
    const handler = (e) => {
      if (e.key === "ArrowRight") next();
      if (e.key === "ArrowLeft") prev();
    };
    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  }, [i]);

  // autoplay
  useEffect(() => {
    if (!autoplay) return;
    const id = setInterval(next, interval);
    return () => clearInterval(id);
  }, [i, autoplay, interval]);

  // swipe
  const onTouchStart = (e) => {
    const t = e.touches[0];
    touch.current = { x: t.clientX, y: t.clientY, dragging: true };
  };
  const onTouchMove = (e) => {
    if (!touch.current.dragging || !trackRef.current) return;
    const dx = e.touches[0].clientX - touch.current.x;
    trackRef.current.style.transform = `translateX(calc(${
      -i * 100
    }% + ${dx}px))`;
  };
  const onTouchEnd = (e) => {
    if (!trackRef.current) return;
    trackRef.current.style.transform = `translateX(${-i * 100}%)`;
    const dx =
      (e.changedTouches?.[0].clientX ?? touch.current.x) - touch.current.x;
    if (Math.abs(dx) > 50) dx < 0 ? next() : prev();
    touch.current.dragging = false;
  };

  return (
    <section className="gy">
      <div
        className="gy-viewport"
        onTouchStart={onTouchStart}
        onTouchMove={onTouchMove}
        onTouchEnd={onTouchEnd}
      >
        <div
          className="gy-track"
          ref={trackRef}
          style={{ transform: `translateX(${-i * 100}%)` }}
        >
          {images.map((src, idx) => (
            <figure className="gy-slide" key={idx}>
              <img src={src} alt={`Foto ${idx + 1}`} />
            </figure>
          ))}
        </div>
      </div>

      {/* Dots */}
      <div className="gy-dots">
        {images.map((_, idx) => (
          <button
            key={idx}
            className={`gy-dot ${i === idx ? "active" : ""}`}
            onClick={() => go(idx)}
            aria-label={`Ir a la foto ${idx + 1}`}
          />
        ))}
      </div>
    </section>
  );
}
