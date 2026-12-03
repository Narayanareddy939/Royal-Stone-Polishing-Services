import { ArrowRight, MapPin } from "lucide-react";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { BUSINESS } from "../data/site";

export default function Hero() {
  return (
    <section id="home" data-testid="hero-section" className="bg-white">
      <div className="grid min-h-[560px] lg:grid-cols-[0.88fr_1.12fr]">
        <motion.div
          initial={{ opacity: 0, x: -24 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.7, ease: [0.2, 0.8, 0.2, 1] }}
          className="order-2 flex flex-col justify-center bg-[#F5F2EC] px-5 py-12 sm:px-8 sm:py-14 lg:order-1 lg:px-9 xl:px-10"
        >
          <p className="flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.2em] text-[#A85D45] sm:text-xs">
            <span className="h-px w-8 bg-[#A85D45]" /> Professional Stone Care
          </p>
          <h1 data-testid="hero-headline" className="mt-5 max-w-[660px] font-serif text-[2.5rem] font-semibold leading-[1.05] tracking-[-0.025em] text-[#252925] sm:text-5xl xl:text-[3.5rem]">
            Expert Marble &amp;<br className="hidden sm:block" /> Stone Polishing<br className="hidden sm:block" /> <em className="font-medium text-[#A85D45]">in Hyderabad</em>
          </h1>
          <p className="mt-5 max-w-xl text-sm leading-7 text-[#454943] sm:text-base">
            Restore, protect, and enhance the natural beauty of your marble, granite, and stone surfaces with our professional polishing services.
          </p>
          <div className="mt-7 flex flex-col gap-3 sm:flex-row">
            <Link to="/contact" className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-[#A85D45] px-7 text-sm font-semibold text-white shadow-[0_8px_20px_rgba(168,93,69,0.22)] transition-colors hover:bg-[#914B37]">
              Get a Free Quote <ArrowRight className="h-4 w-4" />
            </Link>
            <Link to="/services" className="inline-flex min-h-12 items-center justify-center rounded-full border border-[#252925]/30 px-7 text-sm font-semibold text-[#252925] transition-colors hover:border-[#252925] hover:bg-[#252925] hover:text-white">
              Our Services
            </Link>
          </div>
          <p className="mt-6 flex items-center gap-2 text-xs text-[#454943] sm:text-sm">
            <MapPin className="h-4 w-4 text-[#A85D45]" /> {BUSINESS.category} · Hyderabad, Telangana
          </p>
        </motion.div>
        <motion.div
          initial={{ opacity: 0, scale: 0.97, rotateY: -3 }}
          animate={{ opacity: 1, scale: 1, rotateY: 0 }}
          transition={{ duration: 0.85, delay: 0.12, ease: [0.2, 0.8, 0.2, 1] }}
          whileHover={{ scale: 1.012, rotateY: -1 }}
          style={{ transformPerspective: 1400, transformStyle: "preserve-3d" }}
          className="hero-image-motion relative order-1 min-h-[300px] overflow-hidden rounded-2xl shadow-[0_24px_70px_-30px_rgba(37,41,37,0.45)] sm:min-h-[390px] lg:order-2 lg:min-h-full lg:rounded-l-3xl lg:rounded-r-none"
        >
          <img
            src="/images/hero-marble.jpg"
            alt="Polished marble floor in a refined architectural interior"
            fetchPriority="high"
            className="absolute inset-0 h-full w-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#252925]/40 via-transparent to-transparent" />
          <p className="absolute bottom-5 right-5 rounded-full border border-white/40 bg-[#252925]/50 px-4 py-2 text-[10px] font-medium uppercase tracking-[0.18em] text-white sm:bottom-7 sm:right-7">
            Natural stone · considered care
          </p>
        </motion.div>
      </div>
    </section>
  );
}
