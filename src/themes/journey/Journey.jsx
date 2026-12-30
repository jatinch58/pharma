import { useEffect, useRef, useState } from "react";
import "./journey.css";
import { PHARMACY as P, LICENSE as L, PHARMACISTS, STATS, STOCK_LABEL } from "../../data.js";
import { useCatalogue, usePageTitle, useInView } from "../../shared/hooks.js";
import CountNum from "../../shared/CountNum.jsx";

// 0..1 progress of the timeline through the viewport, drives the drawn line
function useLine(ref) {
  const [p, setP] = useState(0);
  useEffect(() => {
    const f = () => {
      const el = ref.current; if (!el) return;
      const r = el.getBoundingClientRect();
      setP(Math.max(0, Math.min(1, (innerHeight * 0.6 - r.top) / r.height)));
    };
    f(); addEventListener("scroll", f, { passive: true }); addEventListener("resize", f);
    return () => { removeEventListener("scroll", f); removeEventListener("resize", f); };
  }, [ref]);
  return p;
}

function Step({ n, icon, title, sub, side, children }) {
  const [ref, seen] = useInView(0.2);
  return (
    <section ref={ref} className={`step ${side}${seen ? " in" : ""}`}>
      <div className="node"><span>{icon}</span><b>{n}</b></div>
      <div className="card">
        <small>Step {n}</small><h2>{title}</h2><p className="sub">{sub}</p>
        {children}
      </div>
    </section>
  );
}

export default function Journey() {
  usePageTitle("Amber Journey — Your Pharmacy");
  const c = useCatalogue();
  const line = useRef(null);
  const p = useLine(line);
  const [hq, setHq] = useState("");

  return (
    <div className="jny">
      <a className="skip" href="#main">Skip to main content</a>
      <header className="nav">
        <a href="#top" className="brand"><span>✚</span> Your Pharmacy</a>
        <a className="call" href={P.phoneHref}>Call {P.phone}</a>
      </header>

      <main id="main">
        <section className="hero" id="top">
          <svg className="path" viewBox="0 0 600 120" aria-hidden><path d="M0 90 C 100 10, 200 110, 300 50 S 500 10, 600 60" /></svg>
          <p className="eyebrow">A licensed, transparent pharmacy</p>
          <h1>Your visit,<br /><em>step by step.</em></h1>
          <p className="lead">Follow the path: check our license, meet the pharmacist, find your medicine and come see us.</p>
          <form className="find" onSubmit={(e) => { e.preventDefault(); c.goSearch(hq); }}>
            <input type="search" value={hq} onChange={(e) => setHq(e.target.value)} placeholder="Start with your medicine…" aria-label="Search medicine" />
            <button>Go →</button>
          </form>
          <div className="nums">{STATS.map((s) => <div key={s.label}><b><CountNum n={s.n} suffix={s.suffix} /></b><span>{s.label}</span></div>)}</div>
        </section>

        <div className="trail" ref={line}>
          <div className="rail"><div className="fill" style={{ height: `${p * 100}%` }}><i /></div></div>

          <Step n="1" icon="🛡️" title="Check our license" sub="Official details of the licensed premises." side="l">
            <div className="lno">{L.number}</div>
            <span className="ok">● Valid until {L.validUntil}</span>
            <dl>
              {[["Pharmacy", P.name], ["Holder", L.holder], ["Type", L.type], ["Authority", L.authority], ["Issued", L.issued], ["Premises", P.address]].map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}
            </dl>
          </Step>

          <Step n="2" icon="👩‍⚕️" title="Meet the pharmacists" sub="Registered and currently appointed." side="r">
            <div className="docs">
              {PHARMACISTS.map((x) => (
                <div className="doc" key={x.reg}><div className="av">{x.initials}</div>
                  <div><h3>{x.name}</h3><p>{x.degree} · <span className="okt">Appointed</span></p><small>{x.reg}</small><small>{x.authority}</small></div></div>
              ))}
            </div>
          </Step>

          <Step n="3" icon="💊" title="Find your medicine" sub="Search or filter. Availability is indicative." side="l">
            <input className="q" type="search" value={c.query} onChange={(e) => c.setQuery(e.target.value)} placeholder="Search medicine" aria-label="Search medicine" />
            <div className="chips">{c.cats.map((x) => <button key={x} className={x === c.cat ? "on" : ""} onClick={() => c.setCat(x)}>{x}</button>)}</div>
            <div className="meds">
              {c.list.map((m) => <div key={m.name} className={`med ${m.status}`}><i>{m.icon}</i><div><b>{m.name}</b><small>{m.cat}</small></div><em>{STOCK_LABEL[m.status]}</em></div>)}
            </div>
            {!c.list.length && <p className="sub">Nothing found — call us, we can arrange it.</p>}
            <p className="note">Prescription medicines need a valid prescription.</p>
          </Step>

          <Step n="4" icon="📍" title="Visit or call us" sub={P.hours} side="r">
            <ul className="cl">
              <li><span>📍</span>{P.address}</li>
              <li><a href={P.phoneHref}><span>📞</span>{P.phone}</a></li>
              <li><a href={`mailto:${P.email}`}><span>✉️</span>{P.email}</a></li>
            </ul>
            <a className="big" href={P.phoneHref}>Call the pharmacy</a>
          </Step>
        </div>
      </main>
      <footer className="foot"><span>© {new Date().getFullYear()} {P.name}</span><span>License {L.number}</span></footer>
    </div>
  );
}
