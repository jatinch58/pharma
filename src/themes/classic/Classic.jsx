import { useEffect, useState } from "react";
import "./classic.css";
import { PHARMACY as P, LICENSE as L, PHARMACISTS, STATS, STOCK_LABEL } from "../../data.js";
import { useCatalogue, usePageTitle } from "../../shared/hooks.js";
import CountNum from "../../shared/CountNum.jsx";

const LINKS = [["Home", "#top"], ["License", "#license"], ["Pharmacists", "#pharmacists"], ["Medicines", "#medicines"], ["Contact", "#contact"]];
const today = new Date().toLocaleDateString("en-GB", { day: "2-digit", month: "short", year: "numeric" });
const Logo = ({ light }) => {
  const [first, ...rest] = P.name.split(" ");
  return (
    <a className={`brand${light ? " light" : ""}`} href="#top">
      <span className="logo"><svg viewBox="0 0 24 24" width="22" height="22" fill="#fff"><path d="M9 3h6v6h6v6h-6v6H9v-6H3V9h6z" /></svg></span>
      <span>{first} <b>{rest.join(" ")}</b></span>
    </a>
  );
};
const Head = ({ eyebrow, title, text }) => (
  <div className="sec-head"><span className="eyebrow">{eyebrow}</span><h2>{title}</h2><p>{text}</p></div>
);

// One layout, three colour/font variants (teal, indigo, rose).
function ClassicPage({ variant, title }) {
  usePageTitle(`${title} — Your Pharmacy`);
  const c = useCatalogue();
  const [open, setOpen] = useState(false);
  const [hq, setHq] = useState("");
  useEffect(() => {
    const els = document.querySelectorAll(".cls .sec-head,.cls .stat,.cls .card:not(.hero-card)");
    const io = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } }), { threshold: 0.15 });
    els.forEach((el) => { el.classList.add("rv"); io.observe(el); });
    return () => io.disconnect();
  }, []);
  return (
    <div className={`cls ${variant}`}>
      <a className="skip" href="#main">Skip to main content</a>
      <div className="topbar"><div className="wrap"><span>🕘 {P.hours}</span><a href={P.phoneHref}>📞 Call {P.phone}</a></div></div>
      <header className="nav" id="top">
        <div className="wrap nav-in">
          <Logo />
          <button className="burger" aria-label="Menu" aria-expanded={open} onClick={() => setOpen(!open)}><span /><span /><span /></button>
          <nav className={`links${open ? " open" : ""}`} onClick={() => setOpen(false)}>
            {LINKS.map(([t, h]) => <a key={h} href={h}>{t}</a>)}
            <a className="btn btn-sm" href={P.phoneHref}>Call now</a>
          </nav>
        </div>
      </header>

      <main id="main">
        <section className="hero">
          <div className="blob b1" /><div className="blob b2" />
          <div className="wrap hero-grid">
            <div>
              <span className="pill"><i className="dot" /> Licensed &amp; verified pharmacy</span>
              <h1>Safe medicines.<br /><span className="grad">Transparent information.</span></h1>
              <p className="lead">Check our official pharmacy license, meet our registered pharmacists and see if your medicine is in stock — all in one place.</p>
              <form className="search" role="search" onSubmit={(e) => { e.preventDefault(); c.goSearch(hq); }}>
                <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="11" cy="11" r="7" /><path d="m20 20-3.5-3.5" /></svg>
                <input type="search" value={hq} onChange={(e) => setHq(e.target.value)} placeholder="Check if your medicine is in stock…" aria-label="Search medicine" />
                <button className="btn" type="submit">Search</button>
              </form>
              <div className="cta"><a className="btn btn-ghost" href="#license">View license</a><a className="btn btn-ghost" href="#pharmacists">View pharmacists</a></div>
            </div>
            <aside className="card hero-card">
              <div className="hc-head"><span className="shield">✔</span><div><small>Information last updated</small><strong>{today}</strong></div></div>
              <dl>
                <div><dt>License No.</dt><dd>{L.number}</dd></div>
                <div><dt>Validity</dt><dd>Valid until {L.validUntil}</dd></div>
                <div><dt>Pharmacists on duty</dt><dd>{PHARMACISTS.length}</dd></div>
              </dl>
              <span className="pill ok">Active license</span>
            </aside>
          </div>
        </section>

        <section className="wrap stats">
          {STATS.map((s) => <div key={s.label} className="stat"><b><CountNum n={s.n} suffix={s.suffix} /></b><span>{s.label}</span></div>)}
        </section>

        <section className="sec" id="license"><div className="wrap">
          <Head eyebrow="Official record" title="Pharmacy License Details" text="Official license information for our licensed premises." />
          <div className="card license">
            <div className="lic-top"><div><small>Primary Pharmacy License</small><h3>License No. {L.number}</h3></div><span className="pill ok">Valid until {L.validUntil}</span></div>
            <dl className="grid2">
              <div><dt>Name of the Pharmacy</dt><dd>{P.name}</dd></div>
              <div><dt>License Holder</dt><dd>{L.holder}</dd></div>
              <div className="span2"><dt>Address of Licensed Premises</dt><dd>{P.address}</dd></div>
              <div><dt>License Type</dt><dd>{L.type}</dd></div>
              <div><dt>Issuing Authority</dt><dd>{L.authority}</dd></div>
              <div><dt>Issue Date</dt><dd>{L.issued}</dd></div>
              <div><dt>Expiry / Validity</dt><dd>{L.validUntil}</dd></div>
            </dl>
          </div>
        </div></section>

        <section className="sec alt" id="pharmacists"><div className="wrap">
          <Head eyebrow="Our team" title="Registered Pharmacists" text="Pharmacists currently appointed at the licensed premises." />
          <div className="cards">
            {PHARMACISTS.map((p) => (
              <article className="card pharm" key={p.reg}>
                <div className="avatar">{p.initials}</div><h3>{p.name}</h3><p className="deg">{p.degree}</p>
                <span className="pill ok">Currently appointed</span>
                <dl><div><dt>Registration No.</dt><dd>{p.reg}</dd></div><div><dt>Authority</dt><dd>{p.authority}</dd></div></dl>
              </article>
            ))}
          </div>
        </div></section>

        <section className="sec" id="medicines"><div className="wrap">
          <Head eyebrow="Catalogue" title="Check medicine availability" text="Search or filter. Availability is indicative — please call to confirm." />
          <div className="toolbar">
            <div className="search small">
              <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="11" cy="11" r="7" /><path d="m20 20-3.5-3.5" /></svg>
              <input type="search" value={c.query} onChange={(e) => c.setQuery(e.target.value)} placeholder="Search medicine or category" aria-label="Search medicine" />
            </div>
            <div className="chips">{c.cats.map((x) => <button key={x} className={`chip${x === c.cat ? " on" : ""}`} onClick={() => c.setCat(x)}>{x}</button>)}</div>
          </div>
          <div className="med-grid">
            {c.list.map((m) => (
              <div className="med" key={m.name}><i>{m.icon}</i><div><h4>{m.name}</h4><small>{m.cat}</small><span className={`tag ${m.status}`}>{STOCK_LABEL[m.status]}</span></div></div>
            ))}
          </div>
          {!c.list.length && <p className="empty">No medicine found. Call us — we may still be able to arrange it.</p>}
          <p className="note">⚠ Prescription medicines are dispensed only against a valid prescription from a registered medical practitioner.</p>
        </div></section>

        <section className="sec alt" id="contact"><div className="wrap">
          <Head eyebrow="Get in touch" title="Contact information" text="Visit or contact the pharmacy for any enquiry or verification." />
          <div className="cards c3">
            <div className="card contact"><span className="ic">📍</span><h3>Address</h3><p>{P.address}</p></div>
            <a className="card contact" href={P.phoneHref}><span className="ic">📞</span><h3>Phone</h3><p>{P.phone}</p></a>
            <a className="card contact" href={`mailto:${P.email}`}><span className="ic">✉️</span><h3>Email</h3><p>{P.email}</p></a>
          </div>
        </div></section>
      </main>

      <footer>
        <div className="wrap foot">
          <div><Logo light /><p>A licensed pharmacy committed to safe medicines and transparent information.</p></div>
          <div><h4>Quick links</h4><a href="#license">License</a><a href="#pharmacists">Pharmacists</a><a href="#medicines">Medicines</a><a href="#contact">Contact</a></div>
          <div><h4>License</h4><p>License No.<br /><b>{L.number}</b></p></div>
        </div>
        <div className="wrap legal"><p>Information displayed is maintained by the pharmacy. Contact the pharmacy or licensing authority for verification.</p><p>© {new Date().getFullYear()} {P.name}. All rights reserved.</p></div>
      </footer>
    </div>
  );
}

export const ClassicTeal = () => <ClassicPage variant="teal" title="Classic Teal" />;
