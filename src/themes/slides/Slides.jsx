import { useEffect, useRef, useState } from "react";
import "./slides.css";
import { PHARMACY as P, LICENSE as L, PHARMACISTS, STATS, STOCK_LABEL } from "../../data.js";
import { useCatalogue, usePageTitle } from "../../shared/hooks.js";
import CountNum from "../../shared/CountNum.jsx";

const SL = ["Welcome", "License", "Pharmacists", "Medicines", "Contact"];

export default function Slides() {
  usePageTitle("Violet Slides — Your Pharmacy");
  const c = useCatalogue();
  const box = useRef(null);
  const idxRef = useRef(0);
  const lock = useRef(false);
  const [idx, setIdx] = useState(0);
  const [hq, setHq] = useState("");

  const go = (i) => {
    const el = box.current; if (!el) return;
    const n = Math.max(0, Math.min(SL.length - 1, i));
    el.scrollTo({ left: n * el.clientWidth, behavior: "smooth" });
  };

  useEffect(() => {
    const el = box.current;
    const onScroll = () => { const i = Math.round(el.scrollLeft / el.clientWidth); idxRef.current = i; setIdx(i); };
    // mouse wheel moves one slide, unless an inner list can still scroll
    const onWheel = (e) => {
      if (Math.abs(e.deltaY) <= Math.abs(e.deltaX) || Math.abs(e.deltaY) < 12) return;
      for (let n = e.target; n && n !== el; n = n.parentElement) {
        if (n.scrollHeight > n.clientHeight + 1 && getComputedStyle(n).overflowY === "auto") {
          const top = n.scrollTop <= 0, bot = n.scrollTop + n.clientHeight >= n.scrollHeight - 1;
          if ((e.deltaY < 0 && !top) || (e.deltaY > 0 && !bot)) return;
        }
      }
      e.preventDefault();
      if (lock.current) return;
      lock.current = true; setTimeout(() => (lock.current = false), 650);
      go(idxRef.current + (e.deltaY > 0 ? 1 : -1));
    };
    const onKey = (e) => {
      if (e.target.tagName === "INPUT") return;
      if (e.key === "ArrowRight" || e.key === "PageDown") go(idxRef.current + 1);
      if (e.key === "ArrowLeft" || e.key === "PageUp") go(idxRef.current - 1);
    };
    el.addEventListener("scroll", onScroll, { passive: true });
    el.addEventListener("wheel", onWheel, { passive: false });
    addEventListener("keydown", onKey);
    return () => { el.removeEventListener("scroll", onScroll); el.removeEventListener("wheel", onWheel); removeEventListener("keydown", onKey); };
  }, []);

  const search = (e) => { e.preventDefault(); c.setQuery(hq); c.setCat("All"); go(3); };
  const cls = (i) => `slide s${i}${idx === i ? " on" : ""}`;

  return (
    <div className="sld">
      <a className="skip" href="#main">Skip to main content</a>
      <header className="hd">
        <button className="brand" onClick={() => go(0)}><span>✚</span>Your Pharmacy</button>
        <div className="dots" role="tablist">
          {SL.map((t, i) => <button key={t} role="tab" aria-selected={idx === i} aria-label={t} className={idx === i ? "on" : ""} onClick={() => go(i)}><i /><span>{t}</span></button>)}
        </div>
        <div className="arr"><button aria-label="Previous slide" disabled={idx === 0} onClick={() => go(idx - 1)}>←</button><button aria-label="Next slide" disabled={idx === SL.length - 1} onClick={() => go(idx + 1)}>→</button></div>
      </header>
      <div className="count"><b>0{idx + 1}</b> / 0{SL.length}</div>

      <main id="main" className="track" ref={box}>
        <section className={cls(0)}><div className="body hero">
          <p className="kick it" style={{ "--d": 0 }}>Licensed pharmacy · {P.hours}</p>
          <h1 className="it" style={{ "--d": 1 }}>Safe medicines.<br /><em>Open books.</em></h1>
          <p className="lead it" style={{ "--d": 2 }}>Swipe, scroll or use the arrow keys to explore our license, pharmacists and stock.</p>
          <form className="find it" style={{ "--d": 3 }} onSubmit={search}>
            <input type="search" value={hq} onChange={(e) => setHq(e.target.value)} placeholder="Is my medicine in stock?" aria-label="Search medicine" />
            <button>Search</button>
          </form>
          <div className="nums it" style={{ "--d": 4 }}>{STATS.map((s) => <div key={s.label}><b><CountNum n={s.n} suffix={s.suffix} /></b><span>{s.label}</span></div>)}</div>
        </div></section>

        <section className={cls(1)}><div className="body">
          <span className="big">02</span>
          <h2 className="it" style={{ "--d": 0 }}>License</h2>
          <div className="lno it" style={{ "--d": 1 }}>{L.number}</div>
          <span className="ok it" style={{ "--d": 2 }}>● Valid until {L.validUntil}</span>
          <dl className="grid">
            {[["Pharmacy", P.name], ["Holder", L.holder], ["Type", L.type], ["Authority", L.authority], ["Issued", L.issued], ["Premises", P.address]].map(([k, v], i) => (
              <div className="it" style={{ "--d": 3 + i }} key={k}><dt>{k}</dt><dd>{v}</dd></div>
            ))}
          </dl>
        </div></section>

        <section className={cls(2)}><div className="body">
          <span className="big">03</span>
          <h2 className="it" style={{ "--d": 0 }}>Pharmacists</h2>
          <div className="duo">
            {PHARMACISTS.map((p, i) => (
              <article className="pc it" style={{ "--d": 1 + i }} key={p.reg}>
                <div className="av">{p.initials}</div>
                <h3>{p.name}</h3><p>{p.degree}</p><span className="ok">✓ Currently appointed</span>
                <small>{p.reg}</small><small>{p.authority}</small>
              </article>
            ))}
          </div>
        </div></section>

        <section className={cls(3)}><div className="body">
          <span className="big">04</span>
          <h2 className="it" style={{ "--d": 0 }}>Medicines</h2>
          <div className="tools it" style={{ "--d": 1 }}>
            <input type="search" value={c.query} onChange={(e) => c.setQuery(e.target.value)} placeholder="Search medicine" aria-label="Search medicine" />
            <div className="chips">{c.cats.map((x) => <button key={x} className={x === c.cat ? "on" : ""} onClick={() => c.setCat(x)}>{x}</button>)}</div>
          </div>
          <div className="meds it" style={{ "--d": 2 }}>
            {c.list.map((m) => <div key={m.name} className={`med ${m.status}`}><i>{m.icon}</i><div><b>{m.name}</b><small>{m.cat}</small></div><em>{STOCK_LABEL[m.status]}</em></div>)}
            {!c.list.length && <p className="empty">Nothing found — call us!</p>}
          </div>
          <p className="note">Prescription medicines need a valid prescription.</p>
        </div></section>

        <section className={cls(4)}><div className="body">
          <span className="big">05</span>
          <h2 className="it" style={{ "--d": 0 }}>Contact</h2>
          <div className="links">
            <a className="it" style={{ "--d": 1 }} href={P.phoneHref}><small>Phone</small><b>{P.phone}</b></a>
            <a className="it" style={{ "--d": 2 }} href={`mailto:${P.email}`}><small>Email</small><b>{P.email}</b></a>
            <div className="it" style={{ "--d": 3 }}><small>Address</small><b>{P.address}</b></div>
          </div>
          <p className="fin it" style={{ "--d": 4 }}>© {new Date().getFullYear()} {P.name} · License {L.number}</p>
        </div></section>
      </main>
    </div>
  );
}
