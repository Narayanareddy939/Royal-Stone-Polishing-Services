import { useEffect } from "react";
import { BrowserRouter, Route, Routes, useLocation } from "react-router-dom";
import { MotionConfig } from "framer-motion";
import { Toaster } from "./Ui/sonner";
import "./App.css";
import Footer from "./Site/Footer";
import HomePage from "./Site/HomePage";
import Navbar from "./Site/Navbar";
import ServiceDetailPage from "./Site/ServiceDetailPage";
import {
  AboutPage,
  ContactPage,
  GalleryPage,
  NotFoundPage,
  ServicesPage,
} from "./Site/Pages";
import { BUSINESS, MARBLE_SERVICES } from "./data/site";

function SiteLayout() {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "instant" });
    const service = MARBLE_SERVICES.find((item) => pathname === `/services/${item.id}`);
    const pageTitle = service
      ? `${service.title} | ${BUSINESS.name}`
      : {
          "/": `${BUSINESS.name} | Hyderabad`,
          "/services": `Our Services | ${BUSINESS.name}`,
          "/about": `About Us | ${BUSINESS.name}`,
          "/gallery": `Project Gallery | ${BUSINESS.name}`,
          "/contact": `Contact Us | ${BUSINESS.name}`,
        }[pathname] || `${BUSINESS.name} | Hyderabad`;
    document.title = pageTitle;
  }, [pathname]);

  return (
    <div id="top" className="min-h-screen overflow-x-clip bg-[#F5F2EC] text-[#252925]">
      <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:bg-white focus:px-4 focus:py-2">
        Skip to content
      </a>
      <Navbar />
      <main id="main">
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/services" element={<ServicesPage />} />
          <Route path="/services/:serviceId" element={<ServiceDetailPage />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/gallery" element={<GalleryPage />} />
          <Route path="/contact" element={<ContactPage />} />
          <Route path="*" element={<NotFoundPage />} />
        </Routes>
      </main>
      <Footer />
      <Toaster position="top-center" />
    </div>
  );
}

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <BrowserRouter>
        <SiteLayout />
      </BrowserRouter>
    </MotionConfig>
  );
}
