import "./herbal.css";
import { PHARMACY as P, LICENSE as L, PHARMACISTS, STATS, STOCK_LABEL } from "../../data.js";
import { useCatalogue, usePageTitle } from "../../shared/hooks.js";
import CountNum from "../../shared/CountNum.jsx";

// Leaf-shaped button
function LeafBtn({ href, children, alt, ...r }) {
  const T = href ? "a" : "button";
  return <T href={href} className={`her-btn${alt ? " alt" : ""}`} {...r}>{children}</T>;
}
const Leaf = ({ style }) => <span className="her-leaf" style={style} aria-hidden />;

export default function Herbal() {
  usePageTitle("Herbal Blister — Your Pharmacy");
  const c = useCatalogue();
  return (
    <div className="her">
      <a className="skip" href="#main">Skip to main content</a>
      <header className="her-nav">
        <a href="#top" className="her-brand">🌿 <span>Your <b>Pharmacy</b></span></a>
        <nav>
          {["license", "pharmacists", "medicines", "contact"].map((s) => <a key={s} href={`#${s}`}>{s}</a>)}
          <LeafBtn href={P.phoneHref}>Call us</LeafBtn>
        </nav>
      </header>

      <main id="main">
        <section className="her-hero" id="top">
          <Leaf style={{ right: "6%", top: "10%", "--s": 190, "--r": "25deg" }} />
          <Leaf style={{ right: "22%", top: "52%", "--s": 120, "--r": "-30deg", "--o": ".5" }} />
          <Leaf style={{ left: "-30px", bottom: "8%", "--s": 150, "--r": "70deg", "--o": ".35" }} />
          <div className="txt">
            <span className="her-badge">Licensed · Trusted · Natural care</span>
            <h1>Healing that grows from <em>honest</em> roots.</h1>
            <p>Verified license, qualified pharmacists and a transparent medicine shelf, all in one place.</p>
            <form className="her-search" onSubmit={(e) => { e.preventDefault(); c.goSearch(new FormData(e.target).get("q")); }}>
              <input name="q" type="search" placeholder="Find your medicine…" aria-label="Search medicine" />
              <LeafBtn type="submit">Search</LeafBtn>
            </form>
            <div className="row"><LeafBtn href="#license" alt>View license</LeafBtn><LeafBtn href="#pharmacists" alt>Meet pharmacists</LeafBtn></div>
          </div>
          <div className="mortar" aria-hidden>
            <div className="bowl">🏺</div>
            <div className="ring"><b>{L.validUntil.slice(-4)}</b><small>license valid until</small></div>
          </div>
        </section>

        <section className="her-stats">
          {STATS.map((s) => <div key={s.label}><b><CountNum n={s.n} suffix={s.suffix} /></b><span>{s.label}</span></div>)}
        </section>

        <section className="her-sec" id="license">
          <h2>Pharmacy license</h2><p className="sub">Official record of our licensed premises.</p>
          <div className="her-lic">
            <div className="side"><span>🌱</span><small>Valid until</small><b>{L.validUntil}</b></div>
            <div className="main">
              <small>Drug license number</small><h3>{L.number}</h3>
              <dl>
                <div><dt>Pharmacy</dt><dd>{P.name}</dd></div><div><dt>Holder</dt><dd>{L.holder}</dd></div>
                <div><dt>Type</dt><dd>{L.type}</dd></div><div><dt>Authority</dt><dd>{L.authority}</dd></div>
                <div><dt>Issued</dt><dd>{L.issued}</dd></div><div><dt>Address</dt><dd>{P.address}</dd></div>
              </dl>
            </div>
          </div>
        </section>

        <section className="her-sec tint" id="pharmacists">
          <h2>Registered pharmacists</h2><p className="sub">Qualified professionals currently on our team.</p>
          <div className="her-pgrid">
            {PHARMACISTS.map((p) => (
              <article key={p.reg} className="her-ph">
                <div className="av">{p.initials}</div>
                <h3>{p.name}</h3><p className="deg">{p.degree}</p>
                <span className="her-chip">✓ Currently appointed</span>
                <small>{p.reg}</small><small>{p.authority}</small>
              </article>
            ))}
          </div>
        </section>

        <section className="her-sec" id="medicines">
          <h2>Medicine blister shelf</h2><p className="sub">Each dome is a dose — green is ready, amber is low, empty is out.</p>
          <div className="her-tools">
            <input type="search" value={c.query} onChange={(e) => c.setQuery(e.target.value)} placeholder="Search medicine" aria-label="Search medicine" />
            <div className="chips">{c.cats.map((x) => <button key={x} className={x === c.cat ? "on" : ""} onClick={() => c.setCat(x)}>{x}</button>)}</div>
          </div>
          <div className="her-foil">
            {c.list.map((m) => (
              <div key={m.name} className={`cell ${m.status}`}>
                <div className="dome"><span>{m.icon}</span></div>
                <h4>{m.name}</h4><small>{m.cat}</small>
                <em>{STOCK_LABEL[m.status]}</em>
              </div>
            ))}
          </div>
          {!c.list.length && <p className="empty">No medicine found. Call us — we can arrange it.</p>}
          <p className="her-note">🌿 Prescription medicines are dispensed only against a valid prescription.</p>
        </section>

        <section className="her-sec tint" id="contact">
          <h2>Visit or reach us</h2>
          <div className="her-contacts">
            <div><span>📍</span><b>Address</b><p>{P.address}</p></div>
            <a href={P.phoneHref}><span>📞</span><b>Phone</b><p>{P.phone}</p></a>
            <a href={`mailto:${P.email}`}><span>✉️</span><b>Email</b><p>{P.email}</p></a>
          </div>
        </section>
      </main>
      <footer className="her-foot"><b>🌿 {P.name}</b><span>License {L.number} · © {new Date().getFullYear()}</span></footer>
    </div>
  );
}
