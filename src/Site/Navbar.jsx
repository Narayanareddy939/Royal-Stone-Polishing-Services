import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronDown, Menu, Phone, X } from "lucide-react";
import { Link, NavLink } from "react-router-dom";
import { Logo } from "./Logo";
import { BUSINESS, MARBLE_SERVICES, NAV } from "../data/site";

const linkClass = ({ isActive }) =>
  `relative py-2 text-[13px] font-medium transition-colors after:absolute after:inset-x-0 after:-bottom-0.5 after:h-px after:origin-left after:scale-x-0 after:bg-[#C8856D] after:transition-transform hover:text-[#D9A08B] hover:after:scale-x-100 ${
    isActive ? "text-[#D9A08B] after:scale-x-100" : "text-white/90"
  }`;

export default function Navbar() {
  const [open, setOpen] = useState(false);

  const closeMenu = () => setOpen(false);

  return (
    <header data-testid="site-navbar" className="sticky top-0 z-50 border-b border-white/10 bg-[#252925] text-white shadow-[0_8px_24px_rgba(16,18,16,0.12)]">
      <nav className="flex h-[72px] w-full items-center justify-between gap-5 px-4 sm:px-6 lg:px-8" aria-label="Main navigation">
        <Link to="/" onClick={closeMenu} aria-label={`${BUSINESS.name} home`} className="shrink-0">
          <Logo />
        </Link>

        <div className="hidden items-center gap-7 lg:flex">
          {NAV.map((item) => item.id === "services" ? (
            <div key={item.id} className="group relative">
              <NavLink to={item.path} className={linkClass} data-testid="nav-link-services">
                <span className="inline-flex items-center gap-1">{item.label}<ChevronDown className="h-3.5 w-3.5 transition-transform group-hover:rotate-180" /></span>
              </NavLink>
              <div className="invisible absolute left-0 top-full z-50 mt-2 w-64 translate-y-1 rounded-sm border border-[#D8D2C8] bg-white py-2 text-[#252925] opacity-0 shadow-xl transition-all group-hover:visible group-hover:translate-y-0 group-hover:opacity-100 group-focus-within:visible group-focus-within:translate-y-0 group-focus-within:opacity-100">
                {MARBLE_SERVICES.map((service) => (
                  <Link key={service.id} to={`/services/${service.id}`} className="block px-4 py-2.5 text-sm hover:bg-[#F5F2EC] hover:text-[#A85D45]">
                    {service.title}
                  </Link>
                ))}
              </div>
            </div>
          ) : (
            <NavLink key={item.id} to={item.path} end={item.path === "/"} className={linkClass} data-testid={`nav-link-${item.id}`}>
              {item.label}
            </NavLink>
          ))}
        </div>

        <div className="hidden items-center lg:flex">
          <a href={`tel:${BUSINESS.phoneTel}`} data-testid="nav-phone-link" className="inline-flex min-h-11 items-center gap-2 rounded-full bg-[#A85D45] px-5 text-sm font-semibold text-white shadow-[0_6px_18px_rgba(168,93,69,0.2)] transition-colors hover:bg-[#914B37]">
            <Phone className="h-4 w-4" /> {BUSINESS.phoneDisplay}
          </a>
        </div>

        <button
          type="button"
          onClick={() => setOpen((value) => !value)}
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          data-testid="mobile-menu-toggle"
          className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/20 text-white lg:hidden"
        >
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </nav>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-[#141714]/60 lg:hidden"
            onClick={closeMenu}
          >
            <motion.div
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ duration: 0.25 }}
              className="ml-auto flex h-full w-[min(88vw,390px)] flex-col bg-[#252925] px-6 pb-8 pt-5 text-white"
              onClick={(event) => event.stopPropagation()}
            >
              <div className="flex items-center justify-between border-b border-white/15 pb-5">
                <Logo />
                <button type="button" onClick={closeMenu} aria-label="Close menu" className="flex h-10 w-10 items-center justify-center rounded-full border border-white/20">
                  <X className="h-5 w-5" />
                </button>
              </div>
              <nav className="mt-4 flex flex-1 flex-col" aria-label="Mobile navigation">
                {NAV.map((item) => (
                  <NavLink
                    key={item.id}
                    to={item.path}
                    end={item.path === "/"}
                    onClick={closeMenu}
                    className={({ isActive }) => `border-b border-white/10 py-4 font-serif text-2xl ${isActive ? "text-[#D9A08B]" : "text-white"}`}
                    data-testid={`mobile-nav-link-${item.id}`}
                  >
                    {item.label}
                  </NavLink>
                ))}
              </nav>
              <a href={`tel:${BUSINESS.phoneTel}`} onClick={closeMenu} className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-[#A85D45] font-semibold">
                <Phone className="h-4 w-4" /> {BUSINESS.phoneDisplay}
              </a>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
