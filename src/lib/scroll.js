let lenis = null;

export const setLenis = (instance) => {
  lenis = instance;
};

export function scrollToId(id) {
  const el = document.getElementById(id);
  if (!el) return;
  if (lenis) lenis.scrollTo(el, { offset: id === "home" ? 0 : -64, duration: 1.4 });
  else el.scrollIntoView({ behavior: "smooth" });
}
    