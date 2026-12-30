import "./lab.css";
import { PHARMACY as P, LICENSE as L, PHARMACISTS, STATS, STOCK_LABEL } from "../../data.js";
import { useCatalogue, usePageTitle } from "../../shared/hooks.js";
import CountNum from "../../shared/CountNum.jsx";

const LEVEL = { in: 90, low: 38, out: 6 };
const ECG = "M0 50 H70 L85 50 L95 18 L110 86 L125 50 H190 L205 50 L215 30 L228 62 L240 50 H330 L345 50 L355 14 L370 90 L385 50 H480";

// Test-tube button: cork on the left, liquid rises on hover.
function Tube({ href, children, ghost, ...r }) {
  const T = href ? "a" : "button";
  return <T href={href} className={`lab-btn${ghost ? " ghost" : ""}`} {...r}><i className="cork" /><span>{children}</span></T>;
}
const Panel = ({ id, code, title, children }) => (
  <section className="lab-sec" id={id}>
    <h2><small>{code}</small>{title}</h2>{children}
  </section>
);

export default function Lab() {
  usePageTitle("Neon Lab — Your Pharmacy");
  const c = useCatalogue();
  return (
    <div className="lab">
      <a className="skip" href="#main">Skip to main content</a>
      <header className="lab-nav">
        <a href="#top" className="lab-brand"><span className="pulse" />YOUR_PHARMACY<em>.sys</em></a>
        <nav>{["license", "pharmacists", "medicines", "contact"].map((s, i) => <a key={s} href={`#${s}`}>0{i + 1}/{s}</a>)}</nav>
      </header>

      <main id="main">
        <section className="lab-hero" id="top">
          <svg className="ecg" viewBox="0 0 480 100" preserveAspectRatio="none" aria-hidden>
            <path d={ECG} className="base" /><path d={ECG} pathLength="1" className="beat" />
          </svg>
          <div className="in">
            <p className="status"><span className="pulse" /> SYSTEM ONLINE · LICENSE VERIFIED</p>
            <h1>Diagnose.<br />Dispense.<br /><span>Deliver.</span></h1>
            <p className="lead">A transparent, licensed pharmacy. Run a stock check, read the registry, meet the pharmacists on duty.</p>
            <form className="lab-search" onSubmit={(e) => { e.preventDefault(); c.goSearch(new FormData(e.target).get("q")); }}>
              <span>&gt;</span><input name="q" type="search" placeholder="query medicine_" aria-label="Search medicine" />
              <Tube type="submit">RUN</Tube>
            </form>
            <div className="row"><Tube href="#license" ghost>license.view</Tube><Tube href={P.phoneHref} ghost>call.pharmacy</Tube></div>
          </div>
        </section>

        <section className="lab-stats">
          {STATS.map((s) => <div key={s.label}><b><CountNum n={s.n} suffix={s.suffix} /></b><span>{s.label}</span></div>)}
        </section>

        <Panel id="license" code="// 01" title="LICENSE REGISTRY">
          <div className="lab-report">
            <div className="bar"><span>SPECIMEN REPORT #{L.number.slice(-6)}</span><b className="ok">● VALID · {L.validUntil}</b></div>
            <h3>{L.number}</h3>
            <dl>
              {[["PHARMACY", P.name], ["HOLDER", L.holder], ["TYPE", L.type], ["AUTHORITY", L.authority], ["ISSUED", L.issued], ["EXPIRES", L.validUntil], ["PREMISES", P.address]].map(([k, v]) => (
                <div key={k}><dt>{k}</dt><dd>{v}</dd></div>
              ))}
            </dl>
          </div>
        </Panel>

        <Panel id="pharmacists" code="// 02" title="PHARMACISTS ON DUTY">
          <div className="lab-ph">
            {PHARMACISTS.map((p, i) => (
              <article key={p.reg} className="term">
                <div className="dots"><i /><i /><i /><span>operator_0{i + 1}</span></div>
                <pre>{`> name      : ${p.name}\n> degree    : ${p.degree}\n> reg_no    : ${p.reg}\n> authority : ${p.authority}\n> status    : `}<b className="ok">APPOINTED</b><span className="cur" /></pre>
              </article>
            ))}
          </div>
        </Panel>

        <Panel id="medicines" code="// 03" title="STOCK LEVELS">
          <div className="lab-tools">
            <input type="search" value={c.query} onChange={(e) => c.setQuery(e.target.value)} placeholder="filter --name" aria-label="Search medicine" />
            <div className="chips">{c.cats.map((x) => <button key={x} className={x === c.cat ? "on" : ""} onClick={() => c.setCat(x)}>{x}</button>)}</div>
          </div>
          <div className="lab-meds">
            {c.list.map((m) => (
              <div key={m.name} className={`lab-med ${m.status}`}>
                <div className="rack"><div className="fillt" style={{ height: `${LEVEL[m.status]}%` }}><u /><u /><u /></div></div>
                <div><h4>{m.name}</h4><small>{m.cat}</small><p>{STOCK_LABEL[m.status].toUpperCase()} · {LEVEL[m.status]}%</p></div>
              </div>
            ))}
          </div>
          {!c.list.length && <p className="empty">ERR 404 :: no matching compound. Call to enquire.</p>}
          <p className="lab-note">⚠ Rx-only compounds dispensed on valid prescription.</p>
        </Panel>

        <Panel id="contact" code="// 04" title="CONTACT CHANNEL">
          <div className="lab-con">
            <p><span>addr&nbsp;</span>{P.address}</p>
            <p><span>tel&nbsp;&nbsp;</span><a href={P.phoneHref}>{P.phone}</a></p>
            <p><span>mail&nbsp;</span><a href={`mailto:${P.email}`}>{P.email}</a></p>
          </div>
        </Panel>
      </main>
      <footer className="lab-foot">© {new Date().getFullYear()} {P.name} :: LIC {L.number}</footer>
    </div>
  );
}
