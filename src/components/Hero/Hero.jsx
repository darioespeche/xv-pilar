import { useEffect, useState } from "react";
import "./Hero.css";

export default function Hero() {
  // Countdown básico
  const eventDate = new Date("2025-08-31T21:00:00").getTime();
  const [timeLeft, setTimeLeft] = useState({ d: 0, h: 0, m: 0, s: 0 });

  useEffect(() => {
    const timer = setInterval(() => {
      const now = Date.now();
      const diff = Math.max(eventDate - now, 0);
      setTimeLeft({
        d: Math.floor(diff / (1000 * 60 * 60 * 24)),
        h: Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60)),
        m: Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60)),
        s: Math.floor((diff % (1000 * 60)) / 1000),
      });
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  return (
    <section className="hero">
      {/* Texto principal */}
      <div className="hero-text">
        <h1>PILAR</h1>
        <p>MIS XV</p>
      </div>

      {/* Foto principal */}
      <div className="hero-photo">
        <img src="/photo1.jpg" alt="Pilar" />
      </div>

      {/* Countdown */}
      <div className="countdown">
        <h3>Faltan:</h3>
        <div className="count-grid">
          <div className="count-box">
            <span>{timeLeft.d}</span>
            <small>Días</small>
          </div>
          <div className="count-box">
            <span>{timeLeft.h}</span>
            <small>Horas</small>
          </div>
          <div className="count-box">
            <span>{timeLeft.m}</span>
            <small>Min</small>
          </div>
          <div className="count-box">
            <span>{timeLeft.s}</span>
            <small>Seg</small>
          </div>
        </div>
      </div>
    </section>
  );
}
