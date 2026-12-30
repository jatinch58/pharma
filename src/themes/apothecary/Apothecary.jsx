import "./apothecary.css";
import { PHARMACY as P, LICENSE as L, PHARMACISTS, STATS, STOCK_LABEL } from "../../data.js";
import { useCatalogue, usePageTitle } from "../../shared/hooks.js";
import CountNum from "../../shared/CountNum.jsx";

const Orn = ({ children = "❦" }) => <div className="apo-orn"><span>{children}</span></div>;
const Btn = ({ href, children, alt, ...r }) => {
  const T = href ? "a" : "button";
  return <T href={href} className={`apo-btn${alt ? " alt" : ""}`} {...r}>{children}</T>;
};

export default function Apothecary() {
  usePageTitle("Old Apothecary — Your Pharmacy");
  const c = useCatalogue();
  return (
    <div className="apo">
      <a className="skip" href="#main">Skip to main content</a>
      <div className="apo-top">Est. Dispensing Chemists &amp; Druggists · {P.hours}</div>
      <header className="apo-head" id="top">
        <nav>
          <a href="#license">License</a><a href="#pharmacists">Pharmacists</a>
        </nav>
        <div className="apo-title"><span>℞</span><h1>Your Pharmacy</h1><small>Apothecary &amp; Dispensary</small></div>
        <nav>
          <a href="#medicines">Medicines</a><a href="#contact">Contact</a>
        </nav>
      </header>

      <main id="main">
        <section className="apo-hero">
          <div className="apo-frame">
            <p className="apo-eyebrow">— Pure drugs, honestly dispensed —</p>
            <h2>Medicines compounded with <i>care</i> &amp; recorded in <i>full view</i></h2>
            <p className="apo-lead">Inspect our dispensing licence, make the acquaintance of our registered pharmacists and enquire after the stock on our shelves.</p>
            <form className="apo-search" onSubmit={(e) => { e.preventDefault(); c.goSearch(new FormData(e.target).get("q")); }}>
              <input name="q" type="search" placeholder="Name a medicine…" aria-label="Search medicine" />
              <Btn type="submit">Enquire</Btn>
            </form>
            <div className="apo-row"><Btn href="#license" alt>Read the licence</Btn><Btn href={P.phoneHref} alt>Telephone us</Btn></div>
          </div>
        </section>

        <section className="apo-stats">
          {STATS.map((s) => <div key={s.label}><b><CountNum n={s.n} suffix={s.suffix} /></b><span>{s.label}</span></div>)}
        </section>

        <Orn />
        <section className="apo-sec" id="license">
          <h2>The Licence</h2>
          <div className="apo-cert">
            <div className="seal">✠<small>Valid till<br />{L.validUntil}</small></div>
            <p className="kicker">Certificate of Registration</p>
            <h3>{L.number}</h3>
            <p className="line">This is to certify that <b>{P.name}</b>, held by <b>{L.holder}</b>, is licensed under <b>{L.type}</b> by the <b>{L.authority}</b>.</p>
            <dl>
              <div><dt>Issued</dt><dd>{L.issued}</dd></div><div><dt>Expires</dt><dd>{L.validUntil}</dd></div>
              <div><dt>Premises</dt><dd>{P.address}</dd></div>
            </dl>
          </div>
        </section>

        <Orn>✦</Orn>
        <section className="apo-sec" id="pharmacists">
          <h2>Our Registered Pharmacists</h2>
          <div className="apo-pgrid">
            {PHARMACISTS.map((p) => (
              <article className="apo-bottle" key={p.reg}>
                <div className="neck" /><div className="body">
                  <div className="lbl">
                    <small>Dispensed by</small><h3>{p.name}</h3><p>{p.degree}</p>
                    <hr /><span>Reg. {p.reg}</span><span>{p.authority}</span>
                    <em>Currently appointed</em>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </section>

        <Orn>❦</Orn>
        <section className="apo-sec wide" id="medicines">
          <h2>The Shelves</h2>
          <div className="apo-tools">
            <input type="search" value={c.query} onChange={(e) => c.setQuery(e.target.value)} placeholder="Search the shelves…" aria-label="Search medicine" />
            <div className="chips">{c.cats.map((x) => <button key={x} className={x === c.cat ? "on" : ""} onClick={() => c.setCat(x)}>{x}</button>)}</div>
          </div>
          <div className="apo-shelf">
            {c.list.map((m) => (
              <div className={`apo-jar ${m.status}`} key={m.name}>
                <div className="lid" />
                <div className="glass">
                  <div className="tag"><span className="ic">{m.icon}</span><h4>{m.name}</h4><small>{m.cat}</small></div>
                  <div className="stamp">{STOCK_LABEL[m.status]}</div>
                </div>
              </div>
            ))}
          </div>
          {!c.list.length && <p className="apo-empty">Alas, nothing of that name. Pray enquire in person.</p>}
          <p className="apo-note">N.B. Medicines of the prescription class are dispensed upon a physician's written order only.</p>
        </section>

        <Orn />
        <section className="apo-sec" id="contact">
          <h2>Call Upon Us</h2>
          <div className="apo-contacts">
            <div><small>Address</small>{P.address}</div>
            <a href={P.phoneHref}><small>Telephone</small>{P.phone}</a>
            <a href={`mailto:${P.email}`}><small>Correspondence</small>{P.email}</a>
          </div>
        </section>
      </main>
      <footer className="apo-foot">
        <span>℞</span><p>Your Pharmacy · Licence {L.number} · © {new Date().getFullYear()}</p>
      </footer>
    </div>
  );
}
