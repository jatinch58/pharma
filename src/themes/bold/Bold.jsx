import "./bold.css";
import { PHARMACY as P, LICENSE as L, PHARMACISTS, STATS, STOCK_LABEL } from "../../data.js";
import { useCatalogue, usePageTitle } from "../../shared/hooks.js";
import CountNum from "../../shared/CountNum.jsx";

const Btn = ({ href, children, c = "y", ...r }) => {
  const T = href ? "a" : "button";
  return <T href={href} className={`brt-btn ${c}`} {...r}>{children}</T>;
};
const WORDS = ["LICENSED", "VERIFIED", "TRUSTED", "REGISTERED PHARMACISTS", "GENUINE MEDICINES", "OPEN DAILY"];

export default function Bold() {
  usePageTitle("Bold Pop — Your Pharmacy");
  const c = useCatalogue();
  const strip = [...WORDS, ...WORDS].map((w, i) => <span key={i}>{w} ✱</span>);
  return (
    <div className="brt">
      <a className="skip" href="#main">Skip to main content</a>
      <header className="brt-nav">
        <a href="#top" className="brt-brand">YOUR<br />PHARMACY<b>+</b></a>
        <nav>{["license", "pharmacists", "medicines", "contact"].map((s) => <a key={s} href={`#${s}`}>{s}</a>)}</nav>
        <Btn href={P.phoneHref} c="r">CALL NOW</Btn>
      </header>

      <main id="main">
        <section className="brt-hero" id="top">
          <div>
            <p className="tagline">// LICENSED PHARMACY · {P.hours.toUpperCase()}</p>
            <h1>REAL MEDS.<br /><mark>REAL</mark> PEOPLE.<br />REAL <u>PROOF.</u></h1>
            <form className="brt-search" onSubmit={(e) => { e.preventDefault(); c.goSearch(new FormData(e.target).get("q")); }}>
              <input name="q" type="search" placeholder="TYPE A MEDICINE NAME" aria-label="Search medicine" />
              <Btn type="submit" c="b">CHECK STOCK</Btn>
            </form>
            <div className="row"><Btn href="#license" c="g">SEE LICENSE</Btn><Btn href="#pharmacists" c="p">MEET PHARMACISTS</Btn></div>
          </div>
          <aside className="brt-badge">
            <small>LICENSE NO.</small><b>{L.number}</b>
            <span>VALID TILL<br />{L.validUntil}</span>
            <i>✔</i>
          </aside>
        </section>

        <div className="brt-marquee" aria-hidden><div>{strip}{strip}</div></div>

        <section className="brt-stats">
          {STATS.map((s, i) => <div key={s.label} className={`s${i}`}><b><CountNum n={s.n} suffix={s.suffix} /></b><span>{s.label}</span></div>)}
        </section>

        <section className="brt-sec" id="license">
          <h2><em>01</em>LICENSE</h2>
          <div className="brt-card lic">
            <div className="bar"><b>{L.number}</b><span>VALID UNTIL {L.validUntil}</span></div>
            <dl>
              {[["PHARMACY", P.name], ["HOLDER", L.holder], ["TYPE", L.type], ["AUTHORITY", L.authority], ["ISSUED", L.issued], ["PREMISES", P.address]].map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}
            </dl>
          </div>
        </section>

        <section className="brt-sec" id="pharmacists">
          <h2><em>02</em>PHARMACISTS</h2>
          <div className="brt-pgrid">
            {PHARMACISTS.map((p, i) => (
              <article key={p.reg} className={`brt-card ph c${i}`}>
                <div className="av">{p.initials}</div>
                <h3>{p.name}</h3><p>{p.degree}</p>
                <span className="stick">CURRENTLY APPOINTED</span>
                <small>{p.reg}</small><small>{p.authority}</small>
              </article>
            ))}
          </div>
        </section>

        <section className="brt-sec" id="medicines">
          <h2><em>03</em>IN STOCK?</h2>
          <div className="brt-tools">
            <input type="search" value={c.query} onChange={(e) => c.setQuery(e.target.value)} placeholder="SEARCH…" aria-label="Search medicine" />
            <div className="chips">{c.cats.map((x) => <button key={x} className={x === c.cat ? "on" : ""} onClick={() => c.setCat(x)}>{x}</button>)}</div>
          </div>
          <div className="brt-meds">
            {c.list.map((m) => (
              <div key={m.name} className={`brt-card med ${m.status}`}>
                <span className="ic">{m.icon}</span>
                <h4>{m.name}</h4><small>{m.cat}</small>
                <b>{STOCK_LABEL[m.status].toUpperCase()}</b>
              </div>
            ))}
          </div>
          {!c.list.length && <p className="brt-empty">NOTHING FOUND. CALL US!</p>}
          <p className="brt-note">⚠ PRESCRIPTION MEDICINES NEED A VALID PRESCRIPTION.</p>
        </section>

        <section className="brt-sec" id="contact">
          <h2><em>04</em>FIND US</h2>
          <div className="brt-con">
            <div className="brt-card y"><small>ADDRESS</small><p>{P.address}</p></div>
            <a className="brt-card r" href={P.phoneHref}><small>PHONE</small><p>{P.phone}</p></a>
            <a className="brt-card b" href={`mailto:${P.email}`}><small>EMAIL</small><p>{P.email}</p></a>
          </div>
        </section>
      </main>
      <footer className="brt-foot"><b>YOUR PHARMACY+</b><span>LIC {L.number} · © {new Date().getFullYear()}</span></footer>
    </div>
  );
}
