import { useRef, useState } from "react";
import "./portal.css";
import { PHARMACY as P, LICENSE as L, PHARMACISTS, STATS, STOCK_LABEL } from "../../data.js";
import { useCatalogue, usePageTitle } from "../../shared/hooks.js";
import CountNum from "../../shared/CountNum.jsx";

const TABS = [["License", "🛡️"], ["Pharmacists", "👩‍⚕️"], ["Medicines", "💊"], ["Contact", "📍"]];

export default function Portal() {
  usePageTitle("Emerald Portal — Your Pharmacy");
  const c = useCatalogue();
  const [tab, setTab] = useState(0);
  const [hq, setHq] = useState("");
  const area = useRef(null);
  const open = (i) => { setTab(i); area.current?.scrollIntoView({ behavior: "smooth", block: "start" }); };
  const search = (e) => { e.preventDefault(); c.setQuery(hq); c.setCat("All"); open(2); };
  const onKey = (e) => {
    if (e.key === "ArrowRight") setTab((tab + 1) % 4);
    if (e.key === "ArrowLeft") setTab((tab + 3) % 4);
  };

  return (
    <div className="ptl">
      <a className="skip" href="#main">Skip to main content</a>
      <header className="top" id="top">
        <div className="wrap row">
          <a href="#top" className="brand"><span className="lg">✚</span>Your <b>Pharmacy</b></a>
          <div className="hr2"><span className="hrs">🕘 {P.hours}</span><a className="btn" href={P.phoneHref}>📞 {P.phone}</a></div>
        </div>
      </header>

      <main id="main">
        <section className="hero">
          <i className="orb o1" /><i className="orb o2" />
          <div className="wrap hg">
            <div>
              <span className="tag"><i /> Verified &amp; licensed</span>
              <h1>Everything about our pharmacy, <em>verified</em> in one place.</h1>
              <p className="lead">Open a tab to see our license, registered pharmacists, live medicine availability and how to reach us.</p>
              <form className="find" onSubmit={search}>
                <input type="search" value={hq} onChange={(e) => setHq(e.target.value)} placeholder="Search a medicine…" aria-label="Search medicine" />
                <button className="btn">Check stock</button>
              </form>
            </div>
            <aside className="vcard">
              <svg viewBox="0 0 52 52" className="chk" aria-hidden><circle cx="26" cy="26" r="23" /><path d="M15 27l8 8 15-17" /></svg>
              <small>License verified</small>
              <b>{L.number}</b>
              <div className="vrow"><span>Valid until</span><strong>{L.validUntil}</strong></div>
              <div className="vrow"><span>Pharmacists on duty</span><strong>{PHARMACISTS.length}</strong></div>
            </aside>
          </div>
        </section>

        <section className="wrap stats">
          {STATS.map((s) => <div key={s.label}><b><CountNum n={s.n} suffix={s.suffix} /></b><span>{s.label}</span></div>)}
        </section>

        <section className="wrap area" ref={area}>
          <div className="tabs" role="tablist" onKeyDown={onKey} style={{ "--i": tab }}>
            <span className="ind" />
            {TABS.map(([t, ic], i) => (
              <button key={t} role="tab" aria-selected={tab === i} tabIndex={tab === i ? 0 : -1} className={tab === i ? "on" : ""} onClick={() => setTab(i)}><i>{ic}</i><span>{t}</span></button>
            ))}
          </div>

          <div className="panel" key={tab} role="tabpanel">
            {tab === 0 && (
              <div className="lic">
                <div className="banner it" style={{ "--d": 0 }}><div><small>Primary pharmacy license</small><h2>{L.number}</h2></div><span className="ok">● Valid until {L.validUntil}</span></div>
                <div className="tiles">
                  {[["🏪", "Pharmacy", P.name], ["👤", "License holder", L.holder], ["📄", "License type", L.type], ["🏛️", "Issuing authority", L.authority], ["📅", "Issue date", L.issued], ["📍", "Licensed premises", P.address]].map(([ic, k, v], i) => (
                    <div className="tile it" style={{ "--d": i + 1 }} key={k}><i>{ic}</i><div><small>{k}</small><p>{v}</p></div></div>
                  ))}
                </div>
              </div>
            )}
            {tab === 1 && (
              <div className="team">
                {PHARMACISTS.map((p, i) => (
                  <article className="doc it" style={{ "--d": i }} key={p.reg}>
                    <div className="av">{p.initials}</div>
                    <div className="info"><h3>{p.name}</h3><p>{p.degree}</p><span className="ok">✓ Currently appointed</span></div>
                    <dl><div><dt>Registration</dt><dd>{p.reg}</dd></div><div><dt>Authority</dt><dd>{p.authority}</dd></div></dl>
                  </article>
                ))}
              </div>
            )}
            {tab === 2 && (
              <div>
                <div className="tools">
                  <input type="search" value={c.query} onChange={(e) => c.setQuery(e.target.value)} placeholder="Search medicine or category" aria-label="Search medicine" />
                  <div className="chips">{c.cats.map((x) => <button key={x} className={x === c.cat ? "on" : ""} onClick={() => c.setCat(x)}>{x}</button>)}</div>
                </div>
                <div className="meds">
                  {c.list.map((m, i) => (
                    <div className={`med it ${m.status}`} style={{ "--d": Math.min(i, 10) * 0.5 }} key={m.name}>
                      <i>{m.icon}</i><div><h4>{m.name}</h4><small>{m.cat}</small></div><em>{STOCK_LABEL[m.status]}</em>
                    </div>
                  ))}
                </div>
                {!c.list.length && <p className="empty">No medicine found — call us, we can arrange it.</p>}
                <p className="note">Prescription medicines are dispensed only against a valid prescription.</p>
              </div>
            )}
            {tab === 3 && (
              <div className="con">
                <div className="cbox it" style={{ "--d": 0 }}><span>📍</span><h3>Address</h3><p>{P.address}</p></div>
                <a className="cbox it" style={{ "--d": 1 }} href={P.phoneHref}><span>📞</span><h3>Phone</h3><p>{P.phone}</p></a>
                <a className="cbox it" style={{ "--d": 2 }} href={`mailto:${P.email}`}><span>✉️</span><h3>Email</h3><p>{P.email}</p></a>
              </div>
            )}
          </div>
        </section>
      </main>
      <footer className="foot"><div className="wrap row"><span>© {new Date().getFullYear()} {P.name}</span><span>License {L.number}</span></div></footer>
    </div>
  );
}
