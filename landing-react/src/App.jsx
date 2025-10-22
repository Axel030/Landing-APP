import FloatingCarousel from "./components/FloatingCarousel.jsx";
import { useEffect } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
//npm run dev para iniciar el proyecto en la carpeta landing-react.
import Hero from "./components/Hero";
import Features from "./components/Features";
import About from "./components/About";
import Footer from "./components/Footer";

import "./App.css";
import TopBar from "./components/TopBar";

gsap.registerPlugin(ScrollTrigger);

function App() {
  useEffect(() => {
    // Hero
   gsap.fromTo(".hero-content", { y: 50, opacity: 0 }, { y: 0, opacity: 1, duration: 1 });
   gsap.fromTo(".hero-image img", { x: 80, opacity: 0 }, { x: 0, opacity: 1, duration: 1, delay: 0.3 });

    // Features
   gsap.utils.toArray(".feature").forEach((el, i) => {
      gsap.fromTo(
        el,
        { y: 50, opacity: 0 },
        {
         y: 0,
          opacity: 1,
          duration: 1,
          delay: i * 0.2,
          scrollTrigger: {
            trigger: el,
           start: "top 85%",
            toggleActions: "play none none none",
          },
          immediateRender: false,
        }
      );
    });

    // About
    gsap.fromTo(
  ".about-text",
  { x: -80, opacity: 0 },
  {
    x: 0,
    opacity: 1,
    duration: 1,
    scrollTrigger: { trigger: ".about", start: "top 80%", toggleActions: "play none none none" },
    immediateRender: false,
  }
);

gsap.fromTo(
  ".about-image",
  { x: 80, opacity: 0 },
  {
    x: 0,
    opacity: 1,
    duration: 1,
    scrollTrigger: { trigger: ".about", start: "top 80%", toggleActions: "play none none none" },
    immediateRender: false,
  }
);

  }, []);

  return (
    <>
      <TopBar />
      <Hero />
      <Features />
      <About />
      <Footer />
    </>
  );
}

export default App;

