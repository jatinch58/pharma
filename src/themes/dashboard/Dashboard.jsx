import { useEffect, useState } from "react";
import "./dashboard.css";
import { PHARMACY as P, LICENSE as L, PHARMACISTS, STATS, STOCK_LABEL } from "../../data.js";
import { useCatalogue, usePageTitle, useInView } from "../../shared/hooks.js";
import CountNum from "../../shared/CountNum.jsx";

const NAV = [["top", "Overview", "🏠"], ["license", "License", "🛡️"], ["pharmacists", "Pharmacists", "👩‍⚕️"], ["medicines", "Medicines", "💊"], ["contact", "Contact", "📞"]];
const LEVEL = { in: 88, low: 34, out: 4 };
const RING = [92, 100, 85, 100];
const C = 2 * Math.PI * 30;

function Ring({ pct }) {
  const [ref, seen] = useInView(0.4);
  return (
    <svg ref={ref} className="ring" viewBox="0 0 72 72" aria-hidden>
      <circle cx="36" cy="36" r="30" className="trk" />
      <circle cx="36" cy="36" r="30" className="val" style={{ strokeDasharray: C, strokeDashoffset: seen ? C * (1 - pct / 100) : C }} />
      <text x="36" y="40" textAnchor="middle">{pct}%</text>
    </svg>
  );
}

// share of the license period already elapsed
function elapsed() {
  const a = Date.parse(L.issued), b = Date.parse(L.validUntil);
  if (!a || !b) return 40;
  return Math.max(0, Math.min(100, Math.round(((Date.now() - a) / (b - a)) * 100)));
}

export default function Dashboard() {
  usePageTitle("Classic Indigo Dashboard — Your Pharmacy");
  const c = useCatalogue();
  const [active, setActive] = useState("top");
  const [hq, setHq] = useState("");
  const [bar, seenBar] = useInView(0.5);
  const used = elapsed();

  useEffect(() => {
    const f = () => {
      let cur = "top";
      NAV.forEach(([id]) => { const el = document.getElementById(id); if (el && el.getBoundingClientRect().top < 160) cur = id; });
      setActive(cur);
    };
    f(); addEventListener("scroll", f, { passive: true });
    return () => removeEventListener("scroll", f);
  }, []);

  return (
    <div className="dsh">
      <a className="skip" href="#main">Skip to main content</a>
      <aside className="side">
        <a href="#top" className="logo"><span>+</span><b>Your Pharmacy</b></a>
        <nav>
          {NAV.map(([id, t, ic]) => <a key={id} href={`#${id}`} className={active === id ? "on" : ""}><i>{ic}</i>{t}</a>)}
        </nav>
        <div className="callbox">
          <p>Need help?</p><small>{P.hours}</small>
          <a href={P.phoneHref}>📞 {P.phone}</a>
        </div>
      </aside>

      <main id="main" className="main">
        <header className="topbar" id="top">
          <div className="up" style={{ "--d": 0 }}><h1>Welcome 👋</h1><p>Verified pharmacy information at a glance.</p></div>
          <form className="gsearch up" style={{ "--d": 1 }} onSubmit={(e) => { e.preventDefault(); c.goSearch(hq); }}>
            <span>🔍</span><input type="search" value={hq} onChange={(e) => setHq(e.target.value)} placeholder="Search medicine stock…" aria-label="Search medicine" />
            <button>Search</button>
          </form>
        </header>

        <section className="banner up" style={{ "--d": 2 }}>
          <div>
            <span className="chip"><i /> License active</span>
            <h2>Safe medicines. <em>Transparent information.</em></h2>
            <p>Check our license, registered pharmacists and live medicine availability.</p>
            <div className="bt"><a href="#license">View license</a><a href="#pharmacists" className="g">Pharmacists</a></div>
          </div>
          <div className="lic-mini"><small>License No.</small><b>{L.number}</b><span>Valid until {L.validUntil}</span></div>
        </section>

        <section className="kpis">
          {STATS.map((s, i) => (
            <div className="kpi up" style={{ "--d": 3 + i }} key={s.label}>
              <Ring pct={RING[i]} />
              <div><b><CountNum n={s.n} suffix={s.suffix} /></b><span>{s.label}</span></div>
            </div>
          ))}
        </section>

        <section className="panel-wrap" id="license">
          <h2 className="sh">License <small>Official record</small></h2>
          <div className="lic-grid">
            <div className="panel">
              <h3>Verification checklist</h3>
              <ul className="checks">
                {["License number on record", "License currently valid", "Registered pharmacists appointed", "Premises address verified", "Issued by government authority"].map((t, i) => (
                  <li key={t} style={{ "--d": i }}><span>✓</span>{t}</li>
                ))}
              </ul>
              <div className="valid" ref={bar}>
                <div className="vt"><span>License period</span><b>{100 - used}% remaining</b></div>
                <div className="track"><div style={{ width: seenBar ? `${used}%` : 0 }} /></div>
                <div className="vd"><small>{L.issued}</small><small>{L.validUntil}</small></div>
              </div>
            </div>
            <div className="panel">
              <h3>Details</h3>
              <dl>
                {[["Pharmacy", P.name], ["License holder", L.holder], ["License type", L.type], ["Issuing authority", L.authority], ["Issue date", L.issued], ["Premises", P.address]].map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}
              </dl>
            </div>
          </div>
        </section>

        <section className="panel-wrap" id="pharmacists">
          <h2 className="sh">Registered pharmacists <small>{PHARMACISTS.length} on duty</small></h2>
          <div className="panel list">
            <div className="th"><span>Pharmacist</span><span>Registration</span><span>Authority</span><span>Status</span></div>
            {PHARMACISTS.map((p, i) => (
              <div className="tr up" style={{ "--d": i }} key={p.reg}>
                <span className="who"><i>{p.initials}</i><div><b>{p.name}</b><small>{p.degree}</small></div></span>
                <span>{p.reg}</span><span>{p.authority}</span><span><em className="badge in">Currently appointed</em></span>
              </div>
            ))}
          </div>
        </section>

        <section className="panel-wrap" id="medicines">
          <h2 className="sh">Medicine stock <small>{c.list.length} items</small></h2>
          <div className="tools">
            <input type="search" value={c.query} onChange={(e) => c.setQuery(e.target.value)} placeholder="Filter medicines" aria-label="Search medicine" />
            <div className="tabs">{c.cats.map((x) => <button key={x} className={x === c.cat ? "on" : ""} onClick={() => c.setCat(x)}>{x}</button>)}</div>
          </div>
          <div className="panel list">
            <div className="th m"><span>Medicine</span><span>Category</span><span>Stock level</span><span>Status</span></div>
            {c.list.map((m, i) => (
              <div className="tr m" style={{ "--d": Math.min(i, 12) * 0.5 }} key={m.name}>
                <span className="who"><i className="mi">{m.icon}</i><b>{m.name}</b></span>
                <span>{m.cat}</span>
                <span className="lv"><div className={m.status}><u style={{ width: `${LEVEL[m.status]}%` }} /></div></span>
                <span><em className={`badge ${m.status}`}>{STOCK_LABEL[m.status]}</em></span>
              </div>
            ))}
            {!c.list.length && <p className="empty">No medicine found. Please call to check.</p>}
          </div>
          <p className="hint">Prescription medicines are dispensed only against a valid prescription.</p>
        </section>

        <section className="panel-wrap" id="contact">
          <h2 className="sh">Contact <small>Visit or call</small></h2>
          <div className="cgrid">
            <div className="panel cc"><span>📍</span><b>Address</b><p>{P.address}</p></div>
            <a className="panel cc" href={P.phoneHref}><span>📞</span><b>Phone</b><p>{P.phone}</p></a>
            <a className="panel cc" href={`mailto:${P.email}`}><span>✉️</span><b>Email</b><p>{P.email}</p></a>
          </div>
        </section>
        <footer className="foot"><span>© {new Date().getFullYear()} {P.name}</span><span>License {L.number}</span></footer>
      </main>
    </div>
  );
}
