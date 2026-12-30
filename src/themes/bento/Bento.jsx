import "./bento.css";
import { PHARMACY as P, LICENSE as L, PHARMACISTS, STATS, STOCK_LABEL } from "../../data.js";
import { useCatalogue, usePageTitle } from "../../shared/hooks.js";
import CountNum from "../../shared/CountNum.jsx";

const Btn = ({ href, children, light, ...r }) => {
  const T = href ? "a" : "button";
  return <T href={href} className={`bnt-btn${light ? " light" : ""}`} {...r}>{children}</T>;
};

export default function Bento() {
  usePageTitle("Bento Light — Your Pharmacy");
  const c = useCatalogue();
  return (
    <div className="bnt">
      <a className="skip" href="#main">Skip to main content</a>
      <header className="bnt-nav">
        <a href="#top" className="bnt-brand">Your Pharmacy<i>.</i></a>
        <nav>{["license", "pharmacists", "medicines", "contact"].map((s) => <a key={s} href={`#${s}`}>{s}</a>)}</nav>
        <Btn href={P.phoneHref}>Call us</Btn>
      </header>

      <main id="main">
        <section className="bnt-grid" id="top">
          <div className="t hero">
            <p className="eyebrow">Licensed pharmacy</p>
            <h1>Medicine you can <em>verify</em>, people you can trust.</h1>
            <form className="bnt-search" onSubmit={(e) => { e.preventDefault(); c.goSearch(new FormData(e.target).get("q")); }}>
              <input name="q" type="search" placeholder="Search medicines in stock" aria-label="Search medicine" />
              <Btn type="submit">Search</Btn>
            </form>
          </div>
          <a href="#license" className="t dark lic-t"><small>Drug license</small><b>{L.number}</b><span>Valid until {L.validUntil} →</span></a>
          <div className="t orange"><b><CountNum n={STATS[0].n} suffix="+" /></b><span>medicines available</span></div>
          <a href="#pharmacists" className="t"><b><CountNum n={STATS[1].n} /></b><span>registered pharmacists →</span></a>
          <div className="t green"><b>Open daily</b><span>{P.hours.split("·")[1]?.trim() ?? P.hours}</span></div>
        </section>

        <section className="bnt-sec" id="license">
          <h2>License details</h2>
          <div className="bnt-tiles three">
            {[["Pharmacy", P.name], ["License holder", L.holder], ["License type", L.type], ["Issuing authority", L.authority], ["Issued", L.issued], ["Valid until", L.validUntil]].map(([k, v], i) => (
              <div key={k} className={`t sm${i === 5 ? " orange" : ""}`}><small>{k}</small><p>{v}</p></div>
            ))}
            <div className="t sm wide"><small>Licensed premises</small><p>{P.address}</p></div>
          </div>
        </section>

        <section className="bnt-sec" id="pharmacists">
          <h2>Registered pharmacists</h2>
          <div className="bnt-tiles two">
            {PHARMACISTS.map((p, i) => (
              <article key={p.reg} className={`t ph${i ? " green" : ""}`}>
                <div className="av">{p.initials}</div>
                <div><h3>{p.name}</h3><p>{p.degree} · Currently appointed</p><small>{p.reg}</small><small>{p.authority}</small></div>
              </article>
            ))}
          </div>
        </section>

        <section className="bnt-sec" id="medicines">
          <h2>Medicine availability</h2>
          <div className="bnt-tools">
            <input type="search" value={c.query} onChange={(e) => c.setQuery(e.target.value)} placeholder="Search" aria-label="Search medicine" />
            <div className="chips">{c.cats.map((x) => <button key={x} className={x === c.cat ? "on" : ""} onClick={() => c.setCat(x)}>{x}</button>)}</div>
          </div>
          <div className="bnt-meds">
            {c.list.map((m) => (
              <div key={m.name} className={`t med ${m.status}`}>
                <span className="ic">{m.icon}</span>
                <h4>{m.name}</h4><small>{m.cat}</small>
                <em>{STOCK_LABEL[m.status]}</em>
              </div>
            ))}
          </div>
          {!c.list.length && <p className="bnt-empty">No match. Please call us.</p>}
          <p className="bnt-note">Prescription medicines are dispensed only against a valid prescription.</p>
        </section>

        <section className="bnt-sec" id="contact">
          <h2>Contact</h2>
          <div className="bnt-tiles three">
            <div className="t dark"><small>Address</small><p>{P.address}</p></div>
            <a className="t orange" href={P.phoneHref}><small>Phone</small><p>{P.phone}</p></a>
            <a className="t" href={`mailto:${P.email}`}><small>Email</small><p>{P.email}</p></a>
          </div>
        </section>
      </main>
      <footer className="bnt-foot"><span>© {new Date().getFullYear()} {P.name}</span><span>License {L.number}</span></footer>
    </div>
  );
}
