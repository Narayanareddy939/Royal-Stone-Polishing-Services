import { Component, lazy, Suspense, useEffect, useState } from "react";

const HeroMarble3D = lazy(() => import("./HeroMarble3D"));

export const CssOrb = ({ className = "" }) => (
  <div className={`orb-float relative aspect-square ${className}`} aria-hidden="true">
    <div className="absolute inset-0 rounded-full bg-cover bg-center shadow-[0_40px_80px_-30px_rgba(0,0,0,0.7)]" style={{ backgroundImage: "url(/images/tex-carrara-sm.webp)" }} />
    <div className="absolute inset-0 rounded-full" style={{ background: "radial-gradient(circle at 32% 28%, rgba(255,255,255,0.85), rgba(255,255,255,0) 32%), radial-gradient(circle at 70% 80%, rgba(23,25,24,0.55), rgba(23,25,24,0) 55%)" }} />
    <div className="absolute -inset-[18%] rounded-full border border-[#B99A62]/60" style={{ transform: "rotateX(70deg)" }} />
  </div>
);

class Boundary extends Component {
  state = { failed: false };
  static getDerivedStateFromError() { return { failed: true }; }
  render() { return this.state.failed ? this.props.fallback : this.props.children; }
}

const canUseWebGL = () => {
  try {
    const c = document.createElement("canvas");
    return !!(c.getContext("webgl2") || c.getContext("webgl"));
  } catch { return false; }
};

export default function HeroOrb() {
  const [use3D, setUse3D] = useState(false);
  useEffect(() => {
    const desktop = window.matchMedia("(min-width: 1024px)").matches;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!desktop || reduced || !canUseWebGL()) return undefined;
    const t = setTimeout(() => setUse3D(true), 250);
    return () => clearTimeout(t);
  }, []);
  const fallback = <CssOrb className="mx-auto w-[58%]" />;
  if (!use3D) return fallback;
  return (
    <Boundary fallback={fallback}>
      <Suspense fallback={fallback}>
        <div className="h-full w-full" data-testid="hero-3d-canvas"><HeroMarble3D /></div>
      </Suspense>
    </Boundary>
  );
}
