import { useRef, useState } from "react";
import "./storefront.css";
import { PHARMACY as P, LICENSE as L, PHARMACISTS, STATS, STOCK_LABEL } from "../../data.js";
import { useCatalogue, usePageTitle, useInView } from "../../shared/hooks.js";
import CountNum from "../../shared/CountNum.jsx";

const TICK = ["Licensed pharmacy", "Registered pharmacists", "Genuine medicines", "Open every day", "Verified & transparent"];
const WAVE = "M0 40 C 180 0 180 0 360 40 S 540 80 720 40 S 900 0 1080 40 S 1260 80 1440 40 V80 H0 Z";

function Wave({ fill, flip }) {
  const svg = (k) => <svg key={k} viewBox="0 0 1440 80" preserveAspectRatio="none"><path d={WAVE} fill={fill} /></svg>;
  return <div className={`wave${flip ? " inv" : ""}`} aria-hidden><div>{[0, 1, 2].map(svg)}</div></div>;
}
function Rv({ children, className = "", as: T = "div", delay = 0, ...r }) {
  const [ref, seen] = useInView(0.15);
  return <T ref={ref} style={{ transitionDelay: `${delay}ms` }} className={`rv${seen ? " in" : ""} ${className}`} {...r}>{children}</T>;
}

export default function Storefront() {
  usePageTitle("Classic Rose Storefront — Your Pharmacy");
  const c = useCatalogue();
  const [flip, setFlip] = useState(false);
  const [hq, setHq] = useState("");
  const rail = useRef(null);
  const tick = [...TICK, ...TICK, ...TICK, ...TICK].map((t, i) => <span key={i}>✿ {t}</span>);
  const left = [["License", "#license"], ["Pharmacists", "#pharmacists"]], right = [["Medicines", "#medicines"], ["Contact", "#contact"]];

  return (
    <div className="rsf">
      <a className="skip" href="#main">Skip to main content</a>
      <div className="ticker" aria-hidden><div>{tick}</div></div>
      <header className="bar" id="top">
        <nav>{left.map(([t, h]) => <a key={h} href={h}>{t}</a>)}</nav>
        <a href="#top" className="mark"><span>✚</span>Your Pharmacy</a>
        <nav className="r">{right.map(([t, h]) => <a key={h} href={h}>{t}</a>)}<a className="cta" href={P.phoneHref}>Call us</a></nav>
      </header>

      <main id="main">
        <section className="hero">
          <i className="blob b1" /><i className="blob b2" />
          <span className="arch a1">💊</span><span className="arch a2">🩺</span><span className="arch a3">🌿</span>
          <p className="kick">✿ Licensed &amp; verified pharmacy</p>
          <h1>Care you can <em>see</em>,<br />medicine you can <em>trust</em>.</h1>
          <p className="sub">Check our license, meet the pharmacists and see what's on the shelf — before you visit.</p>
          <form className="find" onSubmit={(e) => { e.preventDefault(); c.goSearch(hq); }}>
            <input type="search" value={hq} onChange={(e) => setHq(e.target.value)} placeholder="Is my medicine in stock?" aria-label="Search medicine" />
            <button>Search ✦</button>
          </form>
          <div className="nums">
            {STATS.map((s) => <div key={s.label}><b><CountNum n={s.n} suffix={s.suffix} /></b><span>{s.label}</span></div>)}
          </div>
        </section>
        <Wave fill="#ffe4e1" />

        <section className="blk pink" id="license">
          <Rv as="h2">Our license</Rv>
          <Rv as="p" className="lead">Hover or tap the card to turn it over.</Rv>
          <Rv className="flipwrap">
            <div className={`flip${flip ? " on" : ""}`} onClick={() => setFlip(!flip)}>
              <div className="fin">
                <div className="face front">
                  <small>Drug license</small>
                  <h3>{L.number}</h3>
                  <div className="seal"><b>✓</b>Valid till<br />{L.validUntil}</div>
                  <p>{P.name}</p>
                </div>
                <div className="face back">
                  <dl>
                    {[["Holder", L.holder], ["Type", L.type], ["Authority", L.authority], ["Issued", L.issued], ["Premises", P.address]].map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}
                  </dl>
                </div>
              </div>
            </div>
            <button className="turn" onClick={() => setFlip(!flip)} aria-pressed={flip}>{flip ? "Show front" : "Flip card"} ↻</button>
          </Rv>
        </section>
        <Wave fill="#ffe4e1" flip />

        <section className="blk" id="pharmacists">
          <Rv as="h2">Meet the pharmacists</Rv>
          <Rv as="p" className="lead">Registered professionals, currently appointed.</Rv>
          <div className="fan">
            {PHARMACISTS.map((p, i) => (
              <Rv as="article" key={p.reg} delay={i * 150} className={`pc t${i % 2}`}>
                <div className="ph"><span>{p.initials}</span></div>
                <h3>{p.name}</h3><p className="deg">{p.degree}</p>
                <em>✓ Currently appointed</em>
                <small>{p.reg}</small><small>{p.authority}</small>
              </Rv>
            ))}
          </div>
        </section>

        <section className="blk cream" id="medicines">
          <Rv as="h2">On our shelves</Rv>
          <Rv as="p" className="lead">Swipe through, or search and filter.</Rv>
          <div className="mt">
            <input type="search" value={c.query} onChange={(e) => c.setQuery(e.target.value)} placeholder="Search medicines" aria-label="Search medicine" />
            <div className="pills">{c.cats.map((x) => <button key={x} className={x === c.cat ? "on" : ""} onClick={() => c.setCat(x)}>{x}</button>)}</div>
          </div>
          <div className="railwrap">
            <button className="arr" aria-label="Previous" onClick={() => rail.current.scrollBy({ left: -320, behavior: "smooth" })}>‹</button>
            <div className="rail" ref={rail}>
              {c.list.map((m, i) => (
                <div key={m.name} className={`mc ${m.status}`} style={{ animationDelay: `${Math.min(i, 8) * 60}ms` }}>
                  <div className="em">{m.icon}</div>
                  <h4>{m.name}</h4><small>{m.cat}</small>
                  <span>{STOCK_LABEL[m.status]}</span>
                </div>
              ))}
              {!c.list.length && <p className="none">Nothing found — call us, we can arrange it!</p>}
            </div>
            <button className="arr" aria-label="Next" onClick={() => rail.current.scrollBy({ left: 320, behavior: "smooth" })}>›</button>
          </div>
          <p className="fine">Prescription medicines need a valid prescription.</p>
        </section>

        <section className="blk" id="contact">
          <Rv className="cpanel">
            <h2>Come say hello</h2>
            <div className="citems">
              <div><span>📍</span><p>{P.address}</p></div>
              <a href={P.phoneHref}><span>📞</span><p>{P.phone}</p></a>
              <a href={`mailto:${P.email}`}><span>✉️</span><p>{P.email}</p></a>
            </div>
            <a className="bigcall" href={P.phoneHref}>Call the pharmacy</a>
          </Rv>
        </section>
      </main>
      <Wave fill="#7a1f3d" flip />
      <footer className="foot"><b>Your Pharmacy</b><span>License {L.number} · © {new Date().getFullYear()}</span></footer>
    </div>
  );
}
