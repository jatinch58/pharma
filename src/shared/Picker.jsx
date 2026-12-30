import { Link } from "react-router-dom";
import { THEMES } from "../themes/index.js";
import { usePageTitle } from "./hooks.js";

// Home route: a weekly pill-organiser tray, one compartment per theme.
export default function Picker() {
  usePageTitle("Your Pharmacy — choose a theme");
  return (
    <div className="pk">
      <header className="pk-head">
        <span className="pk-pill">℞ Design gallery</span>
        <h1>Pick your <em>prescription</em></h1>
        <p>{THEMES.length} complete designs of the same pharmacy website. Each has its own colours, fonts and medical-style UI.</p>
      </header>
      <div className="pk-tray">
        {THEMES.map((t, i) => (
          <Link key={t.path} to={`/${t.path}`} className="pk-box" style={{ "--a": t.c[0], "--b": t.c[1], "--c": t.c[2] }}>
            <span className="pk-lid">{i + 1}</span>
            <span className="pk-capsule" aria-hidden />
            <h2>{t.name}</h2>
            <p>{t.tag}</p>
            <small>{t.fonts}</small>
            <span className="pk-go">Open /{t.path} →</span>
          </Link>
        ))}
      </div>
    </div>
  );
}
