import "./capsule.css";
import { PHARMACY as P, LICENSE as L, PHARMACISTS, STATS, STOCK_LABEL } from "../../data.js";
import { useCatalogue, usePageTitle } from "../../shared/hooks.js";
import CountNum from "../../shared/CountNum.jsx";

// Two-tone capsule button: left half = label, right half = arrow.
function CapBtn({ href, children, ghost, ...rest }) {
  const Tag = href ? "a" : "button";
  return (
    <Tag href={href} className={`cap-btn${ghost ? " ghost" : ""}`} {...rest}>
      <span className="l">{children}</span><span className="r">→</span>
    </Tag>
  );
}

const FLOAT = [
  ["6%", "18%", -35, "#ff5a5f", "#fff", 0], ["88%", "12%", 28, "#ffc93c", "#1f2a5a", 1.2],
  ["78%", "70%", -15, "#2fd6a0", "#fff", 2.1], ["10%", "78%", 40, "#1f2a5a", "#ffc93c", 0.7],
];

export default function Capsule() {
  usePageTitle("Capsule Pop — Your Pharmacy");
  const c = useCatalogue();
  return (
    <div className="cap">
      <a className="skip" href="#main">Skip to main content</a>
      <header className="cap-nav">
        <a className="cap-brand" href="#top"><span className="cap-logo" />Your <b>Pharmacy</b></a>
        <nav>
          {["license", "pharmacists", "medicines", "contact"].map((s) => <a key={s} href={`#${s}`}>{s}</a>)}
          <CapBtn href={P.phoneHref}>Call</CapBtn>
        </nav>
      </header>

      <main id="main">
        <section className="cap-hero" id="top">
          {FLOAT.map(([x, y, r, a, b, d], i) => (
            <span key={i} className="cap-float" aria-hidden style={{ left: x, top: y, "--r": `${r}deg`, "--a": a, "--b": b, animationDelay: `${d}s` }} />
          ))}
          <p className="cap-kicker">Licensed &amp; verified pharmacy</p>
          <h1>Take the <span>right</span> medicine,<br />the <span className="y">right</span> way.</h1>
          <p className="cap-lead">Check our license, meet our registered pharmacists and see what's in stock — all in one place.</p>
          <form className="cap-search" onSubmit={(e) => { e.preventDefault(); c.goSearch(new FormData(e.target).get("q")); }}>
            <input name="q" type="search" placeholder="Is my medicine in stock?" aria-label="Search medicine" />
            <CapBtn type="submit">Search</CapBtn>
          </form>
          <div className="cap-ctas"><CapBtn href="#license" ghost>License</CapBtn><CapBtn href="#pharmacists" ghost>Pharmacists</CapBtn></div>
        </section>

        <section className="cap-stats">
          {STATS.map((s, i) => (
            <div key={s.label} className={`cap-dot d${i}`}><b><CountNum n={s.n} suffix={s.suffix} /></b><span>{s.label}</span></div>
          ))}
        </section>

        <section className="cap-sec" id="license">
          <h2>License details</h2>
          <div className="cap-label">
            <div className="cap-label-top"><span>℞ Official license</span><b>Valid until {L.validUntil}</b></div>
            <h3>{L.number}</h3>
            <dl>
              <div><dt>Pharmacy</dt><dd>{P.name}</dd></div><div><dt>Holder</dt><dd>{L.holder}</dd></div>
              <div><dt>Type</dt><dd>{L.type}</dd></div><div><dt>Authority</dt><dd>{L.authority}</dd></div>
              <div><dt>Issued</dt><dd>{L.issued}</dd></div><div><dt>Premises</dt><dd>{P.address}</dd></div>
            </dl>
          </div>
        </section>

        <section className="cap-sec tint" id="pharmacists">
          <h2>Registered pharmacists</h2>
          <div className="cap-pcards">
            {PHARMACISTS.map((p, i) => (
              <article key={p.reg} className={`cap-pcard v${i % 2}`}>
                <div className="top"><div className="av">{p.initials}</div></div>
                <div className="bot">
                  <h3>{p.name}</h3><p>{p.degree} · Currently appointed</p>
                  <small>{p.reg}</small><small>{p.authority}</small>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="cap-sec" id="medicines">
          <h2>Medicine availability</h2>
          <div className="cap-tools">
            <input type="search" value={c.query} onChange={(e) => c.setQuery(e.target.value)} placeholder="Search medicine…" aria-label="Search medicine" />
            <div className="cap-chips">{c.cats.map((x) => <button key={x} className={x === c.cat ? "on" : ""} onClick={() => c.setCat(x)}>{x}</button>)}</div>
          </div>
          <div className="cap-meds">
            {c.list.map((m) => (
              <div key={m.name} className={`cap-med ${m.status}`}>
                <i>{m.icon}</i><div><h4>{m.name}</h4><small>{m.cat}</small></div><em>{STOCK_LABEL[m.status]}</em>
              </div>
            ))}
          </div>
          {!c.list.length && <p className="cap-empty">Nothing found — call us, we can arrange it!</p>}
          <p className="cap-note">Prescription medicines are dispensed only against a valid prescription.</p>
        </section>

        <section className="cap-sec tint" id="contact">
          <h2>Say hello</h2>
          <div className="cap-contacts">
            <div><span>📍</span>{P.address}</div>
            <a href={P.phoneHref}><span>📞</span>{P.phone}</a>
            <a href={`mailto:${P.email}`}><span>✉️</span>{P.email}</a>
          </div>
        </section>
      </main>
      <footer className="cap-foot"><b>Your Pharmacy</b><span>License {L.number} · © {new Date().getFullYear()}</span></footer>
    </div>
  );
}
