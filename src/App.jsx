import React, { useEffect } from 'react';
import Lenis from '@studio-freight/lenis';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Header from './components/Header';
import Hero from './components/Hero';
import Stats from './components/Stats';
import Clients from './components/Clients';
import CaseStudies from './components/CaseStudies';
import Services from './components/Services';
import About from './components/About';
import Footer from './components/Footer';

import Cursor from './components/Cursor';
import Preloader from './components/Preloader';

// ... other imports

gsap.registerPlugin(ScrollTrigger);

function App() {
  const [preloaderFinished, setPreloaderFinished] = React.useState(false);

  useEffect(() => {
    // Lenis setup... (keeping logical, omitted for brevity of replace)
    const lenis = new Lenis({
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      direction: 'vertical',
      gestureDirection: 'vertical',
      smooth: true,
      mouseMultiplier: 1,
      smoothTouch: false,
      touchMultiplier: 2,
    });

    function raf(time) {
      lenis.raf(time);
      requestAnimationFrame(raf);
    }

    requestAnimationFrame(raf);

    return () => {
      lenis.destroy();
    };
  }, []);

  return (
    <>
      <Preloader onComplete={() => setPreloaderFinished(true)} />
      {preloaderFinished && <Cursor />}
      <div className="noise-overlay"></div>

      <div className="app-container">
        <Header />
        <Hero />
        <Stats />
        <CaseStudies />
        <Services />
        <Clients />
        <About />
      </div>
      <Footer />
    </>
  );
}

export default App;
