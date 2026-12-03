import { Clock3, Gem, ShieldCheck, Sparkles } from "lucide-react";
import { motion } from "framer-motion";

const ITEMS = [
  { title: "Expert Craftsmanship", icon: Gem },
  { title: "Affordable Pricing", icon: ShieldCheck },
  { title: "On-Time Service", icon: Clock3 },
  { title: "Long-Lasting Shine", icon: Sparkles },
];

export default function Trust() {
  return (
    <section data-testid="trust-section" className="bg-[#F5F2EC] px-5 py-7 sm:px-7 sm:py-9 lg:px-8">
      <div className="grid w-full grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
        {ITEMS.map(({ title, icon: Icon }, index) => (
          <motion.div
            key={title}
            initial={{ opacity: 0, y: 20, rotateX: -4 }}
            whileInView={{ opacity: 1, y: 0, rotateX: 0 }}
            whileHover={{ y: -6, rotateY: 3, scale: 1.015 }}
            viewport={{ once: true, amount: 0.5 }}
            transition={{ duration: 0.5, delay: index * 0.08 }}
            style={{ transformPerspective: 900, transformStyle: "preserve-3d" }}
            className="interactive-tilt flex min-h-[112px] items-center gap-3 rounded-[20px] border border-[#D8D2C8] bg-white px-4 py-5 shadow-[0_12px_30px_rgba(37,41,37,0.07)] sm:min-h-[132px] sm:gap-4 sm:px-6"
          >
            <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[#F5F2EC] text-[#A85D45] sm:h-12 sm:w-12">
              <Icon className="h-6 w-6 sm:h-7 sm:w-7" strokeWidth={1.5} />
            </span>
            <span className="max-w-32 text-xs font-semibold leading-snug text-[#252925] sm:max-w-none sm:text-sm">{title}</span>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
