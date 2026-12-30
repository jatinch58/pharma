import { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { THEMES } from "../themes/index.js";

// Floating capsule menu that lives on every theme page.
export default function ThemeSwitcher() {
  const [open, setOpen] = useState(false);
  const { pathname } = useLocation();
  return (
    <div className="ts">
      {open && (
        <ul className="ts-menu">
          <li><Link to="/" onClick={() => setOpen(false)}>🏠 All themes</Link></li>
          {THEMES.map((t) => (
            <li key={t.path}>
              <Link to={`/${t.path}`} onClick={() => setOpen(false)} className={pathname === `/${t.path}` ? "on" : ""}>
                <i style={{ background: `linear-gradient(90deg,${t.c[0]} 50%,${t.c[1]} 50%)` }} />{t.name}
              </Link>
            </li>
          ))}
        </ul>
      )}
      <button className="ts-btn" onClick={() => setOpen(!open)} aria-expanded={open}>
        <span>💊</span> Themes
      </button>
    </div>
  );
}
