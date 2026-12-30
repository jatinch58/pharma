import Capsule from "./capsule/Capsule.jsx";
import Syringe from "./syringe/Syringe.jsx";
import Apothecary from "./apothecary/Apothecary.jsx";
import Lab from "./lab/Lab.jsx";
import Herbal from "./herbal/Herbal.jsx";
import Aurora from "./aurora/Aurora.jsx";
import Bold from "./bold/Bold.jsx";
import Bento from "./bento/Bento.jsx";
import { ClassicTeal } from "./classic/Classic.jsx";
import Dashboard from "./dashboard/Dashboard.jsx";
import Storefront from "./storefront/Storefront.jsx";
import Portal from "./portal/Portal.jsx";
import Journey from "./journey/Journey.jsx";
import Split from "./split/Split.jsx";
import Slides from "./slides/Slides.jsx";
import Mobile from "./mobile/Mobile.jsx";

export const THEMES = [
  { path: "capsule", name: "Capsule Pop", tag: "Playful two-tone capsules", fonts: "Fredoka · Nunito", c: ["#ff5a5f", "#1f2a5a", "#ffc93c"], Page: Capsule },
  { path: "syringe", name: "Clinical Syringe", tag: "Clean medical blue with injection details", fonts: "Space Grotesk · IBM Plex Sans", c: ["#0077ff", "#00c2c7", "#06213f"], Page: Syringe },
  { path: "apothecary", name: "Old Apothecary", tag: "Vintage parchment, jars & Rx labels", fonts: "Playfair Display · Cormorant · Special Elite", c: ["#254d3b", "#b8860b", "#f1e6cf"], Page: Apothecary },
  { path: "lab", name: "Neon Lab", tag: "Dark diagnostics, ECG and test tubes", fonts: "Orbitron · JetBrains Mono", c: ["#39ff88", "#22d3ee", "#070b14"], Page: Lab },
  { path: "herbal", name: "Herbal Blister", tag: "Natural green, leaf shapes & blister packs", fonts: "Lora · Karla", c: ["#2f6b3a", "#e29a1f", "#f6f3e8"], Page: Herbal },
  { path: "aurora", name: "Aurora Glass", tag: "Dark frosted glass with glowing gradients", fonts: "Outfit", c: ["#7c5cff", "#22d3ee", "#ffffff"], Page: Aurora },
  { path: "bold", name: "Bold Pop", tag: "Thick outlines, hard shadows, loud colour", fonts: "Archivo Black · Space Mono", c: ["#ffd93d", "#ff6b6b", "#000000"], Page: Bold },
  { path: "bento", name: "Bento Light", tag: "Clean editorial bento-grid layout", fonts: "DM Serif Display · DM Sans", c: ["#111111", "#ff7a3d", "#f5f5f7"], Page: Bento },
  { path: "classic-teal", name: "Classic Teal", tag: "The original clean pharmacy layout in medical teal", fonts: "Plus Jakarta Sans · Inter", c: ["#0d9488", "#2563eb", "#ecfeff"], Page: ClassicTeal },
  { path: "classic-indigo", name: "Indigo Dashboard", tag: "Dark-sidebar dashboard with rings, checklist and stock table", fonts: "Outfit · DM Sans", c: ["#4f46e5", "#7c3aed", "#1e1b4b"], Page: Dashboard },
  { path: "classic-rose", name: "Rose Storefront", tag: "Boutique storefront with waves, flip-card license and carousel", fonts: "DM Serif Display · Karla", c: ["#e85a71", "#7a1f3d", "#ffb88c"], Page: Storefront },
  { path: "portal", name: "Emerald Portal", tag: "One-screen tabbed portal with a sliding tab indicator", fonts: "Sora · Figtree", c: ["#059669", "#0f172a", "#ecfdf5"], Page: Portal },
  { path: "journey", name: "Amber Journey", tag: "Zig-zag timeline that draws itself as you scroll", fonts: "Bricolage Grotesque · Figtree", c: ["#f59e0b", "#1c1917", "#fffbeb"], Page: Journey },
  { path: "split", name: "Ocean Split", tag: "Sticky split-screen with scroll-spy navigation", fonts: "Urbanist · Inter", c: ["#06b6d4", "#082f49", "#f0f9ff"], Page: Split },
  { path: "slides", name: "Violet Slides", tag: "Full-screen horizontal slides, swipe or arrow keys", fonts: "Syne · Figtree", c: ["#7c3aed", "#ec4899", "#faf5ff"], Page: Slides },
  { path: "mobile", name: "Lime Mobile", tag: "Phone-frame app with bottom tab bar", fonts: "Epilogue · Figtree", c: ["#c6f432", "#0f2a1d", "#14532d"], Page: Mobile },
];
