import { ArrowUpRight } from "lucide-react";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { MARBLE_SERVICES } from "../data/site";

export default function ServiceCards({ services = MARBLE_SERVICES }) {
  return (
    <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-5">
      {services.map((service, index) => (
        <motion.article
          key={service.id}
          initial={{ opacity: 0, y: 28, rotateX: -5 }}
          whileInView={{ opacity: 1, y: 0, rotateX: 0 }}
          whileHover={{ y: -7, rotateX: 2, rotateY: -2, scale: 1.015 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.55, delay: Math.min(index * 0.07, 0.28), ease: [0.2, 0.8, 0.2, 1] }}
          style={{ transformPerspective: 1000, transformStyle: "preserve-3d" }}
          className="interactive-tilt group overflow-hidden rounded-[20px] border border-[#D8D2C8] bg-white shadow-[0_12px_28px_rgba(37,41,37,0.08)]"
        >
          <Link to={`/services/${service.id}`} className="block h-full">
            <div className="relative aspect-[4/3] overflow-hidden">
              <img
                src={`/images/${service.image}.webp`}
                alt={`${service.title} stone surface`}
                loading={index < 2 ? "eager" : "lazy"}
                className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <span className="absolute left-3 top-3 flex h-8 w-8 items-center justify-center bg-[#252925]/85 text-xs font-semibold text-white">
                0{index + 1}
              </span>
            </div>
            <div className="flex min-h-[178px] flex-col p-5">
              <h3 className="font-serif text-[1.35rem] leading-tight text-[#252925]">{service.title}</h3>
              <p className="mt-2 flex-1 text-sm leading-relaxed text-[#454943]">{service.desc}</p>
              <span className="mt-4 inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.12em] text-[#A85D45]">
                Learn More <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" />
              </span>
            </div>
          </Link>
        </motion.article>
      ))}
    </div>
  );
}
