import { useRef, useState } from "react";
import { FaMusic } from "react-icons/fa";
import "./MusicButton.css";

export default function MusicButton({ src = "/musica.mp3" }) {
  const audioRef = useRef(null);
  const [on, setOn] = useState(false);

  const toggle = (e) => {
    e.stopPropagation();
    if (!audioRef.current) return;
    if (on) {
      audioRef.current.pause();
      setOn(false);
    } else {
      audioRef.current.play().then(() => setOn(true));
    }
  };

  return (
    <>
      <audio ref={audioRef} src={src} loop preload="auto" />
      <button
        className={`mbtn ${on ? "on" : ""}`}
        onClick={toggle}
        aria-label="Música"
      >
        <FaMusic />
      </button>
    </>
  );
}
