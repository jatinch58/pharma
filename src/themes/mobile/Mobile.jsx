import { useState } from "react";
import "./mobile.css";
import { PHARMACY as P, LICENSE as L, PHARMACISTS, STATS, STOCK_LABEL } from "../../data.js";
import { useCatalogue, usePageTitle } from "../../shared/hooks.js";

const TABS = [["Home", "🏠"], ["License", "🛡️"], ["Team", "👩‍⚕️"], ["Stock", "💊"], ["Contact", "📞"]];
const LEVEL = { in: 90, low: 35, out: 5 };

export default function Mobile() {
  usePageTitle("Lime Mobile — Your Pharmacy");
  const c = useCatalogue();
  const [tab, setTab] = useState(0);
  const [hq, setHq] = useState("");
  const [time] = useState(() => new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }));
  const scr = (i) => `screen${tab === i ? " on" : ""}`;
  const search = (e) => { e.preventDefault(); c.setQuery(hq); c.setCat("All"); setTab(3); };

  return (
    <div className="mob">
      <a className="skip" href="#main">Skip to main content</a>
      <section className="side">
        <p className="kick">✚ Your Pharmacy</p>
        <h1>Your pharmacy,<br /><em>in your pocket.</em></h1>
        <p className="lead">License, pharmacists and live stock — tap through the app preview. On a phone it opens full screen.</p>
        <ul>
          <li>🛡️ Verified license details</li><li>👩‍⚕️ Registered pharmacists</li><li>💊 Search medicine stock</li><li>📞 One-tap call</li>
        </ul>
      </section>

      <div className="phone">
        <i className="notch" />
        <div className="app" id="main">
          <div className="status"><b>{time}</b><span>●●● 5G ▮</span></div>
          <div className="track" style={{ transform: `translateX(${-tab * 100}%)` }}>

            <div className={scr(0)}>
              <div className="scroll">
                <p className="hi it" style={{ "--d": 0 }}>Welcome 👋</p>
                <h2 className="it" style={{ "--d": 1 }}>What do you need today?</h2>
                <form className="sbar it" style={{ "--d": 2 }} onSubmit={search}>
                  <span>🔍</span><input type="search" value={hq} onChange={(e) => setHq(e.target.value)} placeholder="Search medicine…" aria-label="Search medicine" />
                </form>
                <div className="quick">
                  {[["🛡️", "License", 1], ["👩‍⚕️", "Pharmacists", 2], ["💊", "Medicines", 3], ["📍", "Visit us", 4]].map(([ic, t, i], k) => (
                    <button key={t} className="it" style={{ "--d": 3 + k }} onClick={() => setTab(i)}><i>{ic}</i>{t}</button>
                  ))}
                </div>
                <div className="vc it" style={{ "--d": 7 }}>
                  <div><small>License verified</small><b>{L.number}</b><span>Valid until {L.validUntil}</span></div><i>✔</i>
                </div>
                <div className="chips2">{STATS.map((s, k) => <div className="it" style={{ "--d": 8 + k }} key={s.label}><b>{s.n}{s.suffix}</b><span>{s.label}</span></div>)}</div>
              </div>
            </div>

            <div className={scr(1)}>
              <div className="scroll">
                <h2 className="ttl it" style={{ "--d": 0 }}>License</h2>
                <div className="idcard it" style={{ "--d": 1 }}>
                  <small>Drug license</small><b>{L.number}</b>
                  <div><span>{P.name}</span><em>● Valid till {L.validUntil}</em></div>
                </div>
                <ul className="rows">
                  {[["Holder", L.holder], ["Type", L.type], ["Authority", L.authority], ["Issued", L.issued], ["Premises", P.address]].map(([k, v], i) => (
                    <li className="it" style={{ "--d": 2 + i }} key={k}><small>{k}</small><p>{v}</p></li>
                  ))}
                </ul>
              </div>
            </div>

            <div className={scr(2)}>
              <div className="scroll">
                <h2 className="ttl it" style={{ "--d": 0 }}>Pharmacists</h2>
                {PHARMACISTS.map((p, i) => (
                  <article className="doc it" style={{ "--d": 1 + i }} key={p.reg}>
                    <div className="av">{p.initials}</div>
                    <h3>{p.name}</h3><p>{p.degree}</p><span className="ok">✓ Currently appointed</span>
                    <small>{p.reg}</small><small>{p.authority}</small>
                  </article>
                ))}
              </div>
            </div>

            <div className={scr(3)}>
              <div className="scroll">
                <h2 className="ttl it" style={{ "--d": 0 }}>Medicine stock</h2>
                <div className="sbar it" style={{ "--d": 1 }}><span>🔍</span><input type="search" value={c.query} onChange={(e) => c.setQuery(e.target.value)} placeholder="Search…" aria-label="Search medicine" /></div>
                <div className="pills">{c.cats.map((x) => <button key={x} className={x === c.cat ? "on" : ""} onClick={() => c.setCat(x)}>{x}</button>)}</div>
                <ul className="list">
                  {c.list.map((m, i) => (
                    <li className={`it ${m.status}`} style={{ "--d": Math.min(i, 8) * 0.5 + 2 }} key={m.name}>
                      <i>{m.icon}</i><div><b>{m.name}</b><small>{m.cat}</small><div className="bar"><u style={{ width: `${LEVEL[m.status]}%` }} /></div></div><em>{STOCK_LABEL[m.status]}</em>
                    </li>
                  ))}
                </ul>
                {!c.list.length && <p className="none">Nothing found — call us.</p>}
              </div>
            </div>

            <div className={scr(4)}>
              <div className="scroll">
                <h2 className="ttl it" style={{ "--d": 0 }}>Contact</h2>
                <div className="ct it" style={{ "--d": 1 }}><span>📍</span><div><small>Address</small><p>{P.address}</p></div></div>
                <a className="ct it" style={{ "--d": 2 }} href={`mailto:${P.email}`}><span>✉️</span><div><small>Email</small><p>{P.email}</p></div></a>
                <p className="hrs it" style={{ "--d": 3 }}>🕘 {P.hours}</p>
                <a className="callbtn it" style={{ "--d": 4 }} href={P.phoneHref}>📞 Call {P.phone}</a>
              </div>
            </div>
          </div>

          <nav className="tabbar" style={{ "--i": tab }} aria-label="App sections">
            <span className="bub" />
            {TABS.map(([t, ic], i) => <button key={t} className={tab === i ? "on" : ""} onClick={() => setTab(i)} aria-current={tab === i}><i>{ic}</i><span>{t}</span></button>)}
          </nav>
        </div>
      </div>
    </div>
  );
}
