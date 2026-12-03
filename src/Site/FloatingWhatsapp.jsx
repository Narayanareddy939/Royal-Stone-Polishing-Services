import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { WhatsAppIcon } from "./Socialicons";
import { openWhatsAppMessage, GENERAL_MESSAGE } from "../lib/whatsapp";

export default function FloatingWhatsApp() {
  const [show, setShow] = useState(false);
  useEffect(() => {
    const onScroll = () => setShow(window.scrollY > 400);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <AnimatePresence>
      {show && (
        <motion.button
          initial={{ opacity: 0, scale: 0.6, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.6, y: 20 }}
          onClick={() => openWhatsAppMessage(GENERAL_MESSAGE)}
          aria-label="Chat with us on WhatsApp"
          data-testid="floating-whatsapp-btn"
          className="group fixed bottom-5 right-5 z-[60] flex h-14 items-center gap-2 rounded-full bg-[#25D366] pl-4 pr-4 text-[#252925] shadow-[0_14px_40px_-12px_rgba(0,0,0,0.5)] sm:bottom-8 sm:right-8"
        >
          <span className="absolute inset-0 animate-ping rounded-full bg-[#25D366]/40 [animation-duration:2.4s]" />
          <WhatsAppIcon className="relative h-6 w-6" />
          <span className="relative max-w-0 overflow-hidden whitespace-nowrap text-sm font-semibold transition-[max-width] duration-500 group-hover:max-w-[160px]">Free estimate</span>
        </motion.button>
      )}
    </AnimatePresence>
  );
}
