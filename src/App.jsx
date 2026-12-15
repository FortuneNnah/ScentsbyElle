import { useEffect, useRef, useState } from "react";
import heroBg from "./assets/her-vanilla-sky.jpg";
import goldenHour from "./assets/her-golden-hour.jpg";
import crimsonApple from "./assets/her-crimson-apple.jpg";
import vanillaSky from "./assets/hero-bg.jpg";
import cherrySmoke from "./assets/him-cherry-smoke.jpg";
import blueHour from "./assets/him-blue-hour.jpg";
import oudNoir from "./assets/him-oud-noir.jpg";
import "./App.css";


const PRODUCTS = {
  her: [
    { name: "Golden Hour", notes: "Amber · Pear · Musk", price: 68, img: goldenHour, pos: "62% 22%" },
    { name: "Crimson Apple", notes: "Red apple · Rose · Vanilla", price: 72, img: crimsonApple, pos: "60% 55%" },
    { name: "Vanilla Sky", notes: "Vanilla · Bergamot · Sandalwood", price: 64, img: vanillaSky, pos: "50% 45%" },
  ],
  him: [
    { name: "Cherry Smoke", notes: "Black cherry · Tobacco · Cedar", price: 70, img: cherrySmoke, pos: "45% 40%" },
    { name: "Blue Hour", notes: "Lavender · Iris · Vetiver", price: 76, img: blueHour, pos: "50% 55%" },
    { name: "Oud Noir", notes: "Oud · Cardamom · Sandalwood", price: 84, img: oudNoir, pos: "78% 55%" },
  ],
};

const NOTES = ["Amber", "Oud", "Vanilla", "Bergamot", "Sandalwood", "Musk", "Jasmine", "Cedar"];

const ACTS = [
  ["Top", "The first 15 minutes", "Bergamot, pear and pink pepper. Bright, sharp and impossible to ignore."],
  ["Heart", "The next two hours", "Rose, jasmine and warm spice settle in. This is the scent people remember."],
  ["Base", "Up to eight hours", "Amber, sandalwood, vanilla and musk linger on skin, clothes and scarves."],
];


function useReveal() {
  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => {
        if (e.isIntersecting) { e.target.classList.add("is-in"); io.unobserve(e.target); }
      }),
      { threshold: 0.2 }
    );
    document.querySelectorAll("[data-reveal]").forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);
}

/* ---------- Page ---------- */

export default function App() {
  const [scrolled, setScrolled] = useState(false);
  const [who, setWho] = useState("her");
  const [bag, setBag] = useState(0);
  const [bump, setBump] = useState(false);
  const [added, setAdded] = useState(null);
  const [email, setEmail] = useState("");
  const [done, setDone] = useState(false);
  const storyRef = useRef(null);

  useReveal();

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 40);
      const el = storyRef.current;
      if (el) {
        const b = el.getBoundingClientRect();
        el.style.setProperty("--p", Math.max(-1, Math.min(1, (b.top + b.height / 2 - innerHeight / 2) / innerHeight)));
      }
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const addToBag = (name) => {
    setBag((n) => n + 1);
    setBump(true);
    setAdded(name);
    setTimeout(() => setBump(false), 450);
    setTimeout(() => setAdded(null), 1600);
  };
  // Nav links for her / him switch the tab, then the #collection anchor scrolls
  const pick = (w) => () => setWho(w);

  return (
    <>
      {/* ---- Navbar ---- */}
      <header className={`nav ${scrolled ? "nav--solid" : ""}`}>
        <a className="nav__brand" href="#top">Scents <em>by</em> Elle</a>
        <nav className="nav__links" aria-label="Primary">
          <a href="#collection" onClick={pick("her")}>For her</a>
          <a href="#collection" onClick={pick("him")}>For him</a>
          <a href="#notes">The notes</a>
          <a href="#story">Story</a>
        </nav>
        <a className={`nav__bag ${bump ? "is-bump" : ""}`} href="#collection" aria-label={`Bag, ${bag} items`}>
          <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M5 8h14l-1 12H6L5 8z" /><path d="M9 8V6a3 3 0 0 1 6 0v2" /></svg>
          <span>{bag}</span>
        </a>
      </header>

      <main id="top">
        {/* ---- Hero: bottle photo as the background ---- */}
        <section className="hero">
          <img className="hero__bg" src={heroBg} width="736" height="1308" alt="A bottle of amber eau de parfum beside its dark gift box" />
          <div className="hero__copy">
            <p className="eyebrow"><i /> Eau de parfum · New season</p>
            <h1 className="hero__title">
              <span className="mask"><span className="mask__in" style={{ animationDelay: "0.1s" }}>Scent is the part</span></span>
              <span className="mask"><span className="mask__in" style={{ animationDelay: "0.22s" }}>of you they</span></span>
              <span className="mask"><span className="mask__in" style={{ animationDelay: "0.34s" }}><em>remember.</em></span></span>
            </h1>
            <p className="hero__sub">A small collection of long-lasting fragrances for her and for him. Warm, clean and made to be noticed.</p>
            <div className="hero__actions">
              <a className="btn" href="#collection"><span>Shop the collection</span></a>
              <a className="link" href="#notes">How it unfolds</a>
            </div>
          </div>
          <a className="hero__cue" href="#collection" aria-label="Scroll to collection"><i /></a>
        </section>

        {/* ---- Note ticker ---- */}
        <div className="ticker" aria-hidden="true">
          <div className="ticker__track">
            {[0, 1].map((k) => <div className="ticker__set" key={k}>{NOTES.map((n) => <span key={n + k}>{n}</span>)}</div>)}
          </div>
        </div>

        {/* ---- Collection: for her / for him ---- */}
        <section className="collection" id="collection">
          <div className="collection__head" data-reveal>
            <h2>The collection</h2>
            <div className={`switch switch--${who}`} role="tablist" aria-label="Choose collection">
              <span className="switch__thumb" />
              <button role="tab" aria-selected={who === "her"} onClick={() => setWho("her")}>For her</button>
              <button role="tab" aria-selected={who === "him"} onClick={() => setWho("him")}>For him</button>
            </div>
          </div>
          <div className="grid" key={who}>
            {PRODUCTS[who].map((p, i) => (
              <article className="card" key={p.name} style={{ animationDelay: `${i * 90}ms` }}>
                <div className="card__img">
                  <img src={p.img} alt={`${p.name} eau de parfum`} loading="lazy" style={{ objectPosition: p.pos }} />
                  <span className="card__tag">{who === "her" ? "For her" : "For him"}</span>
                  <button className={`card__add ${added === p.name ? "is-added" : ""}`} onClick={() => addToBag(p.name)} aria-label={`Add ${p.name} to bag`}>
                    <svg viewBox="0 0 16 16" aria-hidden="true"><path className="plus" d="M8 3v10M3 8h10" /><path className="tick" pathLength="1" d="M3 8.5l3.2 3L13 4.5" /></svg>
                    <span>{added === p.name ? "Added" : "Add to bag"}</span>
                  </button>
                </div>
                <div className="card__meta">
                  <div><h3>{p.name}</h3><p>{p.notes}</p></div>
                  <span className="card__price">${p.price}</span>
                </div>
              </article>
            ))}
          </div>
          <p className="collection__foot" data-reveal>50 ml eau de parfum · Free delivery on orders over $100</p>
        </section>

        {/* ---- Notes (timeline) ---- */}
        <section className="notes" id="notes">
          <div className="notes__head" data-reveal>
            <h2>Every scent has three acts.</h2>
            <p>What you smell in the shop is not what stays on your skin. Elle builds each fragrance to change, and to get better, through the day.</p>
          </div>
          <ol className="acts" data-reveal>
            {ACTS.map(([a, t, d]) => (
              <li className="act" key={a}>
                <span className="act__dot" />
                <small>{t}</small>
                <h3>{a} notes</h3>
                <p>{d}</p>
              </li>
            ))}
          </ol>
        </section>

        {/* ---- Story ---- */}
        <section className="story" id="story">
          <div className="story__media" ref={storyRef} data-reveal>
            <img src={vanillaSky} alt="Two hands holding a small bottle of vanilla fragrance" loading="lazy" />
          </div>
          <div className="story__copy" data-reveal>
            <h2>Chosen with care. Worn with confidence.</h2>
            <p>Scents by Elle began with one belief: a good fragrance should feel like you, only more. Each bottle in the collection is picked for how it wears over a full day, not just the first spray.</p>
            <a className="link" href="#collection">Find yours</a>
          </div>
        </section>

        {/* ---- Join ---- */}
        <section className="join" id="join">
          <div className="join__inner" data-reveal>
            <h2>Get 10% off your first bottle.</h2>
            <p>Join the list for new arrivals and early access. No spam, only scent.</p>
            <form className="join__form" onSubmit={(e) => { e.preventDefault(); if (email) setDone(true); }}>
              <label className="sr" htmlFor="email">Email address</label>
              <input id="email" type="email" required placeholder="you@email.com" value={email} onChange={(e) => setEmail(e.target.value)} disabled={done} />
              <button className={`btn btn--light ${done ? "btn--done" : ""}`} type="submit" disabled={done}>
                <span>{done ? "You're in" : "Join the list"}</span>
                {done && <svg viewBox="0 0 16 16" aria-hidden="true"><path pathLength="1" d="M3 8.5l3.2 3L13 4.5" fill="none" stroke="#0b1220" strokeWidth="2" strokeLinecap="round" /></svg>}
              </button>
            </form>
          </div>
        </section>
      </main>

      <footer className="footer">
        <p className="footer__word" aria-hidden="true">Scents by Elle</p>
        <div className="footer__row">
          <span>&copy; 2026 Scents by Elle</span>
          <span>Shipping</span><span>Returns</span><span>Contact</span>
        </div>
      </footer>
    </>
  );
}