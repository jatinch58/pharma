import "./aurora.css";
import { PHARMACY as P, LICENSE as L, PHARMACISTS, STATS, STOCK_LABEL } from "../../data.js";
import { useCatalogue, usePageTitle } from "../../shared/hooks.js";
import CountNum from "../../shared/CountNum.jsx";

const Btn = ({ href, children, ghost, ...r }) => {
  const T = href ? "a" : "button";
  return <T href={href} className={`aur-btn${ghost ? " ghost" : ""}`} {...r}>{children}</T>;
};

export default function Aurora() {
  usePageTitle("Aurora Glass — Your Pharmacy");
  const c = useCatalogue();
  return (
    <div className="aur">
      <div className="orbs" aria-hidden><i /><i /><i /></div>
      <a className="skip" href="#main">Skip to main content</a>
      <header className="aur-nav">
        <a href="#top" className="aur-brand"><span />Your Pharmacy</a>
        <nav className="glass">
          {["license", "pharmacists", "medicines", "contact"].map((s) => <a key={s} href={`#${s}`}>{s}</a>)}
        </nav>
        <Btn href={P.phoneHref}>Call now</Btn>
      </header>

      <main id="main">
        <section className="aur-hero" id="top">
          <span className="aur-chip glass"><i /> License verified · valid until {L.validUntil}</span>
          <h1>Healthcare, <span>made transparent.</span></h1>
          <p>Verify our pharmacy license, meet registered pharmacists and check medicine availability — before you step out.</p>
          <form className="aur-search glass" onSubmit={(e) => { e.preventDefault(); c.goSearch(new FormData(e.target).get("q")); }}>
            <input name="q" type="search" placeholder="Search for a medicine…" aria-label="Search medicine" />
            <Btn type="submit">Search</Btn>
          </form>
          <div className="aur-stats">
            {STATS.map((s) => <div key={s.label} className="glass"><b><CountNum n={s.n} suffix={s.suffix} /></b><span>{s.label}</span></div>)}
          </div>
        </section>

        <section className="aur-sec" id="license">
          <h2>Pharmacy license</h2>
          <div className="glass aur-lic">
            <div className="top"><div><small>License number</small><h3>{L.number}</h3></div><span className="aur-ok">● Active · until {L.validUntil}</span></div>
            <dl>
              {[["Pharmacy", P.name], ["Holder", L.holder], ["Type", L.type], ["Authority", L.authority], ["Issued", L.issued], ["Premises", P.address]].map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}
            </dl>
          </div>
        </section>

        <section className="aur-sec" id="pharmacists">
          <h2>Registered pharmacists</h2>
          <div className="aur-pgrid">
            {PHARMACISTS.map((p) => (
              <article key={p.reg} className="glass aur-ph">
                <div className="ring"><div>{p.initials}</div></div>
                <h3>{p.name}</h3><p>{p.degree}</p>
                <span className="aur-ok">● Currently appointed</span>
                <small>{p.reg}</small><small>{p.authority}</small>
              </article>
            ))}
          </div>
        </section>

        <section className="aur-sec" id="medicines">
          <h2>Medicine availability</h2>
          <div className="aur-tools">
            <input className="glass" type="search" value={c.query} onChange={(e) => c.setQuery(e.target.value)} placeholder="Filter medicines" aria-label="Search medicine" />
            <div className="chips">{c.cats.map((x) => <button key={x} className={x === c.cat ? "on" : ""} onClick={() => c.setCat(x)}>{x}</button>)}</div>
          </div>
          <div className="aur-meds">
            {c.list.map((m) => (
              <div key={m.name} className={`glass aur-med ${m.status}`}>
                <span className="ic">{m.icon}</span>
                <div><h4>{m.name}</h4><small>{m.cat}</small></div>
                <em><i />{STOCK_LABEL[m.status]}</em>
              </div>
            ))}
          </div>
          {!c.list.length && <p className="aur-empty">Nothing found. Call us — we can arrange it.</p>}
          <p className="aur-note">Prescription medicines require a valid prescription.</p>
        </section>

        <section className="aur-sec" id="contact">
          <h2>Get in touch</h2>
          <div className="aur-con">
            <div className="glass"><small>Address</small><p>{P.address}</p></div>
            <a className="glass" href={P.phoneHref}><small>Phone</small><p>{P.phone}</p></a>
            <a className="glass" href={`mailto:${P.email}`}><small>Email</small><p>{P.email}</p></a>
          </div>
        </section>
      </main>
      <footer className="aur-foot"><span>© {new Date().getFullYear()} {P.name}</span><span>License {L.number}</span></footer>
    </div>
  );
}
