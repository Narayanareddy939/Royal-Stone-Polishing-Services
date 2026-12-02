import { motion } from "framer-motion";

export const EASE = [0.22, 1, 0.36, 1];

export const Reveal = ({ children, delay = 0, y = 28, className = "", as = "div" }) => {
  const Comp = motion[as];
  return (
    <Comp
      className={className}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.12 }}
      transition={{ duration: 0.9, delay, ease: EASE }}
    >
      {children}
    </Comp>
  );
};

export const Eyebrow = ({ children, dark = false, className = "" }) => (
  <p className={`flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.24em] ${dark ? "text-[#CDB37F]" : "text-[#7A6136]"} ${className}`}>
    <span className={`h-px w-10 ${dark ? "bg-[#B99A62]" : "bg-[#7A6136]"}`} />
    {children}
  </p>
);

export const Img = ({ name, alt, className = "", sizes = "(max-width: 768px) 100vw, 50vw", eager = false }) => (
  <img
    src={`/images/${name}.webp`}
    srcSet={`/images/${name}-sm.webp 720w, /images/${name}.webp 1600w`}
    sizes={sizes}
    alt={alt}
    loading={eager ? "eager" : "lazy"}
    decoding="async"
    className={className}
  />
);
