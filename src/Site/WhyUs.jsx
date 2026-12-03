import { ArrowRight, Clock3, Gem, ShieldCheck, Users } from "lucide-react";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { BUSINESS } from "../data/site";

const FEATURES = [
  { title: "Experienced Team", icon: Users },
  { title: "Premium Equipment", icon: Gem },
  { title: "Quality Materials", icon: ShieldCheck },
  { title: "On-Time Service", icon: Clock3 },
];

export default function WhyUs() {
  return (
    <section id="about" data-testid="why-us-section" className="bg-white">
      <div className="grid lg:grid-cols-2">
        <motion.div
          initial={{ opacity: 0, scale: 1.03 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.7 }}
          className="relative min-h-[340px] overflow-hidden sm:min-h-[450px] lg:min-h-[590px]"
        >
          <img
            src="/images/lobby-gold.webp"
            alt="Marble staircase and polished stone flooring in a grand interior"
            loading="lazy"
            className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 hover:scale-[1.04]"
          />
          <span className="absolute bottom-5 left-5 bg-[#252925]/85 px-4 py-2 text-[10px] font-medium uppercase tracking-[0.18em] text-white">Natural stone, thoughtfully restored</span>
        </motion.div>
        <motion.div
          initial={{ opacity: 0, x: 24 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.65 }}
          className="flex flex-col justify-center bg-[#F5F2EC] px-5 py-12 sm:px-8 sm:py-14 lg:px-9 xl:px-10"
        >
          <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#A85D45]">About Us</p>
          <h2 className="mt-3 font-serif text-4xl font-semibold leading-[1.08] text-[#252925] sm:text-5xl">
            Hyderabad’s Trusted Stone Polishing Experts
          </h2>
          <p className="mt-5 text-sm leading-7 text-[#454943] sm:text-base">
            {BUSINESS.name} provides marble and stone polishing services in Hyderabad. We take care to match our approach to the stone, the surface condition, and the finish you want.
          </p>
          <div className="mt-7 grid grid-cols-2 gap-x-4 gap-y-4 border-y border-[#D8D2C8] py-5">
            {FEATURES.slice(0, 3).map(({ title, icon: Icon }) => (
              <div key={title} className="flex items-center gap-2.5 text-sm text-[#454943]">
                <Icon className="h-5 w-5 shrink-0 text-[#A85D45]" strokeWidth={1.6} />
                <span>{title}</span>
              </div>
            ))}
          </div>
          <Link to="/about" className="mt-7 inline-flex min-h-11 w-fit items-center gap-2 rounded-full bg-[#A85D45] px-6 text-sm font-semibold text-white shadow-[0_8px_20px_rgba(168,93,69,0.2)] transition-colors hover:bg-[#914B37]">
            Know More About Us <ArrowRight className="h-4 w-4" />
          </Link>
        </motion.div>
      </div>
    </section>
  );
}
