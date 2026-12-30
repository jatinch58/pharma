import { useEffect, useMemo, useRef, useState } from "react";
import { MEDS } from "../data.js";

export const CATS = ["All", ...new Set(MEDS.map((m) => m.cat))];

// Search + category filter shared by every theme's medicine section.
export function useCatalogue() {
  const [query, setQuery] = useState("");
  const [cat, setCat] = useState("All");
  const list = useMemo(() => {
    const t = query.trim().toLowerCase();
    return MEDS.filter((m) => (cat === "All" || m.cat === cat) && `${m.name} ${m.cat}`.toLowerCase().includes(t));
  }, [query, cat]);
  const goSearch = (q) => {
    setQuery(q); setCat("All");
    document.getElementById("medicines")?.scrollIntoView({ behavior: "smooth" });
  };
  return { query, setQuery, cat, setCat, cats: CATS, list, goSearch };
}

export function usePageTitle(t) {
  useEffect(() => { document.title = t; }, [t]);
}

export function useScrollProgress() {
  const [p, setP] = useState(0);
  useEffect(() => {
    const f = () => {
      const max = document.documentElement.scrollHeight - innerHeight;
      setP(max > 0 ? Math.min(scrollY / max, 1) : 0);
    };
    f(); addEventListener("scroll", f, { passive: true }); addEventListener("resize", f);
    return () => { removeEventListener("scroll", f); removeEventListener("resize", f); };
  }, []);
  return p;
}

export function useInView(threshold = 0.3) {
  const ref = useRef(null);
  const [seen, setSeen] = useState(false);
  useEffect(() => {
    const el = ref.current; if (!el) return;
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setSeen(true); io.disconnect(); } }, { threshold });
    io.observe(el); return () => io.disconnect();
  }, [threshold]);
  return [ref, seen];
}

export function useCountUp(target, active, ms = 1200) {
  const [v, setV] = useState(0);
  useEffect(() => {
    if (!active) return;
    let raf; const t0 = performance.now();
    const tick = (t) => { const p = Math.min((t - t0) / ms, 1); setV(Math.round(target * p)); if (p < 1) raf = requestAnimationFrame(tick); };
    raf = requestAnimationFrame(tick); return () => cancelAnimationFrame(raf);
  }, [target, active, ms]);
  return v;
}
