import { useEffect, useRef } from 'react';
import { useRoute } from './lib/router';
import { site } from './lib/content';
import Masthead from './components/Masthead';
import Footer from './components/Footer';
import Home from './pages/Home';
import Writings from './pages/Writings';
import Entry from './pages/Entry';
import Lexicon from './pages/Lexicon';
import About from './pages/About';
import CV from './pages/CV';
import DemoReel from './pages/DemoReel';
import Enlaces from './pages/Enlaces';
import NotFound from './pages/NotFound';

export default function App() {
  const route = useRoute();
  const parts = route.split('/').filter(Boolean);
  const section = parts[0] || '';

  const mainRef = useRef(null);
  const firstRender = useRef(true);

  // Al cambiar de página, el foco pasa al contenido (útil con teclado y lectores de pantalla).
  useEffect(() => {
    if (firstRender.current) {
      firstRender.current = false;
      return;
    }
    mainRef.current?.focus({ preventScroll: true });
  }, [route]);

  let page;
  if (section === '') page = <Home />;
  else if (section === 'escritos' && parts[1]) page = <Entry slug={decodeURIComponent(parts[1])} />;
  else if (section === 'escritos') page = <Writings />;
  else if (section === 'lexico') page = <Lexicon />;
  else if (section === 'demo-reel') page = <DemoReel />;
  else if (section === 'enlaces') page = <Enlaces />;
  else if (section === 'acerca') page = <About />;
  else if (section === 'cv') page = <CV />;
  else page = <NotFound />;

  return (
    <>
      <a
        className="skip"
        href="#contenido"
        onClick={(e) => {
          e.preventDefault();
          mainRef.current?.focus();
        }}
      >
        {site.skip}
      </a>
      <div className="page">
        <Masthead section={section} />
        <main id="contenido" ref={mainRef} tabIndex={-1}>
          {page}
        </main>
        <Footer />
      </div>
    </>
  );
}
