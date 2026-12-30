import { useEffect, useState } from "react";
import "./split.css";
import { PHARMACY as P, LICENSE as L, PHARMACISTS, STATS, STOCK_LABEL } from "../../data.js";
import { useCatalogue, usePageTitle, useInView } from "../../shared/hooks.js";
import CountNum from "../../shared/CountNum.jsx";

const NAV = [["stats", "Overview"], ["license", "License"], ["pharmacists", "Pharmacists"], ["medicines", "Medicines"], ["contact", "Contact"]];

function Block({ id, title, kicker, children }) {
  const [ref, seen] = useInView(0.12);
  return (
    <section id={id} ref={ref} className={`blk${seen ? " in" : ""}`}>
      <small>{kicker}</small><h2>{title}</h2>{children}
    </section>
  );
}

export default function Split() {
  usePageTitle("Ocean Split — Your Pharmacy");
  const c = useCatalogue();
  const [active, setActive] = useState("stats");
  const [hq, setHq] = useState("");

  useEffect(() => {
    const f = () => {
      let cur = NAV[0][0];
      NAV.forEach(([id]) => { const el = document.getElementById(id); if (el && el.getBoundingClientRect().top < innerHeight * 0.4) cur = id; });
      setActive(cur);
    };
    f(); addEventListener("scroll", f, { passive: true });
    return () => removeEventListener("scroll", f);
  }, []);

  return (
    <div className="spl">
      <a className="skip" href="#main">Skip to main content</a>
      <aside className="left">
        <i className="wv w1" /><i className="wv w2" /><i className="wv w3" />
        <div className="in">
          <a href="#stats" className="brand"><span>✚</span>Your Pharmacy</a>
          <div className="mid">
            <p className="pill"><i /> Licensed pharmacy</p>
            <h1>Trusted care,<br /><em>fully transparent.</em></h1>
            <p className="lead">License, pharmacists and live stock — all verified and open to see.</p>
            <form className="find" onSubmit={(e) => { e.preventDefault(); c.goSearch(hq); }}>
              <input type="search" value={hq} onChange={(e) => setHq(e.target.value)} placeholder="Search medicine…" aria-label="Search medicine" />
              <button>Search</button>
            </form>
            <div className="lic"><small>License no.</small><b>{L.number}</b><span>Valid until {L.validUntil}</span></div>
          </div>
          <nav>{NAV.map(([id, t], i) => <a key={id} href={`#${id}`} className={active === id ? "on" : ""}><b>0{i + 1}</b>{t}</a>)}</nav>
          <a className="call" href={P.phoneHref}>📞 {P.phone}</a>
        </div>
      </aside>

      <main id="main" className="right">
        <section id="stats" className="stats">
          {STATS.map((s, i) => <div key={s.label} style={{ "--d": i }}><b><CountNum n={s.n} suffix={s.suffix} /></b><span>{s.label}</span></div>)}
        </section>

        <Block id="license" kicker="Official record" title="Pharmacy license">
          <div className="card">
            <div className="lh"><h3>{L.number}</h3><span className="ok">Valid until {L.validUntil}</span></div>
            <dl>{[["Pharmacy", P.name], ["License holder", L.holder], ["License type", L.type], ["Issuing authority", L.authority], ["Issue date", L.issued], ["Premises", P.address]].map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}</dl>
          </div>
        </Block>

        <Block id="pharmacists" kicker="Our team" title="Registered pharmacists">
          <div className="two">
            {PHARMACISTS.map((p) => (
              <article className="card ph" key={p.reg}>
                <div className="av">{p.initials}</div>
                <h3>{p.name}</h3><p>{p.degree}</p><span className="ok">✓ Currently appointed</span>
                <small>{p.reg}</small><small>{p.authority}</small>
              </article>
            ))}
          </div>
        </Block>

        <Block id="medicines" kicker="Catalogue" title="Medicine availability">
          <div className="tools">
            <input type="search" value={c.query} onChange={(e) => c.setQuery(e.target.value)} placeholder="Search medicine" aria-label="Search medicine" />
            <div className="chips">{c.cats.map((x) => <button key={x} className={x === c.cat ? "on" : ""} onClick={() => c.setCat(x)}>{x}</button>)}</div>
          </div>
          <div className="meds">
            {c.list.map((m) => (
              <div key={m.name} className={`med ${m.status}`}><i>{m.icon}</i><div><b>{m.name}</b><small>{m.cat}</small></div><em>{STOCK_LABEL[m.status]}</em></div>
            ))}
          </div>
          {!c.list.length && <p className="empty">No medicine found. Please call us.</p>}
          <p className="note">Prescription medicines are dispensed only against a valid prescription.</p>
        </Block>

        <Block id="contact" kicker="Get in touch" title="Contact">
          <div className="three">
            <div className="card ct"><span>📍</span><small>Address</small><p>{P.address}</p></div>
            <a className="card ct" href={P.phoneHref}><span>📞</span><small>Phone</small><p>{P.phone}</p></a>
            <a className="card ct" href={`mailto:${P.email}`}><span>✉️</span><small>Email</small><p>{P.email}</p></a>
          </div>
        </Block>
        <footer className="foot"><span>© {new Date().getFullYear()} {P.name}</span><span>License {L.number}</span></footer>
      </main>
    </div>
  );
}
