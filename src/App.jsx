import Preload from "./components/Preload/Preload";
import Hero from "./components/Hero/Hero";
import EventInfo from "./components/EventInfo/EventInfo";
import Gallery from "./components/Gallery/Gallery";
import CTA from "./components/CTA/CTA";
import MusicButton from "./components/Music/MusicButton";
import Redes from "./components/Redes/Redes";

export default function App() {
  return (
    <div id="tarjeta">
      <Preload nombre="Pilar" />
      <Hero />
      <MusicButton src="/musica.mp3" />
      <EventInfo />
      <Redes sugerenciasUrl="https://forms.gle/tu-form" hashtag="XV_Pilar" />
      <Gallery />
      <CTA />
    </div>
  );
}
