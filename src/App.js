import { useEffect } from "react";
import Lenis from "lenis";
import "lenis/dist/lenis.css";
import "./App.css";
import { Toaster } from "./Ui/sonner";
import Navbar from "./Site/Navbar";
import Hero from "./Site/Hero";
import Trust from "./Site/Trust";
import Marquee from "./Site/Marquee";
import BeforeAfter from "./Site/Before-after";
import Services from "./Site/Services";
import WhyUs from "./Site/WhyUs";
import Gallery from "./Site/Gallery";
import Reviews from "./Site/Reviews";
import Areas from "./Site/Areas";
import Contact from "./Site/Contact";
import Footer from "./Site/Footer";
import FloatingWhatsApp from "./Site/FloatingWhatsapp";
import { setLenis } from "./lib/scroll";

export default function App() {
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return undefined;
    const lenis = new Lenis({ lerp: 0.09, smoothWheel: true });
    setLenis(lenis);
    let raf;
    const loop = (t) => { lenis.raf(t); raf = requestAnimationFrame(loop); };
    raf = requestAnimationFrame(loop);
    return () => { cancelAnimationFrame(raf); lenis.destroy(); setLenis(null); };
  }, []);

  return (
    <div className="grain overflow-x-clip bg-[#F7F5F0]">
      <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-full focus:bg-white focus:px-4 focus:py-2">Skip to content</a>
      <Navbar />
      <main id="main">
        <Hero />
        <Trust />
        <Marquee />
        <BeforeAfter />
        <Services />
        <WhyUs />
        <Gallery />
        <Reviews />
        <Areas />
        <Contact />
      </main>
      <Footer />
      <FloatingWhatsApp />
      <Toaster position="top-center" />
    </div>
  );
}
