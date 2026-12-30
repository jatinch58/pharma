import "./syringe.css";
import { PHARMACY as P, LICENSE as L, PHARMACISTS, STATS, STOCK_LABEL } from "../../data.js";
import { useCatalogue, usePageTitle, useScrollProgress } from "../../shared/hooks.js";
import CountNum from "../../shared/CountNum.jsx";

const LEVEL = { in: 88, low: 34, out: 4 };

function SyrBtn({ href, children, ghost, ...rest }) {
  const Tag = href ? "a" : "button";
  return <Tag href={href} className={`syr-btn${ghost ? " ghost" : ""}`} {...rest}><span>{children}</span></Tag>;
}
const Divider = ({ label }) => <div className="syr-div"><span>{label}</span></div>;

export default function Syringe() {
  usePageTitle("Clinical Syringe — Your Pharmacy");
  const c = useCatalogue();
  const p = useScrollProgress();
  return (
    <div className="syr">
      <a className="skip" href="#main">Skip to main content</a>

      {/* scroll progress drawn as a syringe: plunger pushes the liquid out of the needle */}
      <div className="syr-prog" aria-hidden>
        <div className="barrel">
          <div className="rod" style={{ width: `${p * 100}%` }}><i className="thumb" /></div>
          <div className="stopper" />
          <div className="liquid" />
        </div>
        <div className="hub" /><div className="needle" />
      </div>

      <header className="syr-nav">
        <a href="#top" className="syr-brand"><b>+</b> Your Pharmacy</a>
        <nav>
          {["license", "pharmacists", "medicines", "contact"].map((s) => <a key={s} href={`#${s}`}>{s}</a>)}
          <SyrBtn href={P.phoneHref}>Call now</SyrBtn>
        </nav>
      </header>

      <main id="main">
        <section className="syr-hero" id="top">
          <div>
            <p className="syr-tag">● Licensed dispensing pharmacy</p>
            <h1>Precision care,<br /><span>measured to the millilitre.</span></h1>
            <p className="syr-lead">Verify our license, consult registered pharmacists, and check medicine stock before you visit.</p>
            <form className="syr-search" onSubmit={(e) => { e.preventDefault(); c.goSearch(new FormData(e.target).get("q")); }}>
              <input name="q" type="search" placeholder="Search medicine, e.g. Paracetamol" aria-label="Search medicine" />
              <SyrBtn type="submit">Search</SyrBtn>
            </form>
            <div className="syr-row"><SyrBtn href="#license" ghost>View license</SyrBtn><SyrBtn href="#pharmacists" ghost>Pharmacists</SyrBtn></div>
          </div>
          <div className="syr-vialwrap" aria-hidden>
            <div className="vial"><i className="vcap" /><div className="glass"><div className="fill"><b /></div><div className="lbl">Rx<small>{L.number.slice(0, 6)}</small></div></div></div>
            <div className="vial small"><i className="vcap" /><div className="glass"><div className="fill f2"><b /></div></div></div>
          </div>
        </section>

        <section className="syr-stats">
          {STATS.map((s) => <div key={s.label}><b><CountNum n={s.n} suffix={s.suffix} /></b><span>{s.label}</span></div>)}
        </section>

        <Divider label="01 · License" />
        <section className="syr-sec" id="license">
          <h2>Pharmacy license</h2>
          <div className="syr-card syr-lic">
            <div className="hd"><div><small>Drug license</small><h3>{L.number}</h3></div><span className="ok">Valid until {L.validUntil}</span></div>
            <dl>
              <div><dt>Pharmacy</dt><dd>{P.name}</dd></div><div><dt>Holder</dt><dd>{L.holder}</dd></div>
              <div><dt>Type</dt><dd>{L.type}</dd></div><div><dt>Authority</dt><dd>{L.authority}</dd></div>
              <div><dt>Issued</dt><dd>{L.issued}</dd></div><div><dt>Expires</dt><dd>{L.validUntil}</dd></div>
              <div className="w"><dt>Premises</dt><dd>{P.address}</dd></div>
            </dl>
          </div>
        </section>

        <Divider label="02 · Pharmacists" />
        <section className="syr-sec" id="pharmacists">
          <h2>Registered pharmacists</h2>
          <div className="syr-pgrid">
            {PHARMACISTS.map((x) => (
              <article key={x.reg} className="syr-card syr-ph">
                <div className="ampoule"><i /></div>
                <div><h3>{x.name}</h3><p>{x.degree} · <span className="ok">Currently appointed</span></p>
                  <small>Reg. {x.reg}</small><small>{x.authority}</small></div>
              </article>
            ))}
          </div>
        </section>

        <Divider label="03 · Stock" />
        <section className="syr-sec" id="medicines">
          <h2>Medicine availability</h2>
          <div className="syr-tools">
            <input type="search" value={c.query} onChange={(e) => c.setQuery(e.target.value)} placeholder="Search medicine" aria-label="Search medicine" />
            <div className="chips">{c.cats.map((x) => <button key={x} className={x === c.cat ? "on" : ""} onClick={() => c.setCat(x)}>{x}</button>)}</div>
          </div>
          <div className="syr-meds">
            {c.list.map((m) => (
              <div key={m.name} className={`syr-card syr-med ${m.status}`}>
                <div className="tube"><div style={{ height: `${LEVEL[m.status]}%` }} /></div>
                <div><h4>{m.name}</h4><small>{m.cat}</small><span>{STOCK_LABEL[m.status]} · {LEVEL[m.status]} ml</span></div>
              </div>
            ))}
          </div>
          {!c.list.length && <p className="empty">No match. Please call to check.</p>}
          <p className="syr-note">Prescription drugs are dispensed only against a valid prescription.</p>
        </section>

        <Divider label="04 · Contact" />
        <section className="syr-sec" id="contact">
          <h2>Contact</h2>
          <div className="syr-contacts">
            <div className="syr-card"><small>Address</small><p>{P.address}</p></div>
            <a className="syr-card" href={P.phoneHref}><small>Phone</small><p>{P.phone}</p></a>
            <a className="syr-card" href={`mailto:${P.email}`}><small>Email</small><p>{P.email}</p></a>
          </div>
        </section>
      </main>
      <footer className="syr-foot"><span>© {new Date().getFullYear()} {P.name}</span><span>License {L.number}</span></footer>
    </div>
  );
}
