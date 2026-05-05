import { useState, useEffect, useRef } from "react";
import "./app.css";

/* ── data ─────────────────────────────────────────────── */
const PILLS = [
  { num: "01", label: "Individuální přístup", sub: "Každá práce přizpůsobena konkrétnímu pacientovi a ošetřujícímu lékaři." },
  { num: "02", label: "Moderní technologie", sub: "CAD/CAM výroba, digitální skenování a prémiové materiály." },
  { num: "03", label: "15 let zkušeností", sub: "Stovky realizovaných prací, spolehlivá spolupráce se stomatolegy." },
  { num: "04", label: "Rychlé dodání", sub: "Standardní termíny i expresní zakázky dle dohody." },
];

const STATS = [
  { num: "15+", label: "Let zkušeností" },
  { num: "2 400+", label: "Spokojených pacientů" },
  { num: "98%", label: "Přesnost výroby" },
  { num: "5 ★", label: "Hodnocení klientů" },
];

const SERVICES = [
  { icon: "🦷", title: "Keramické korunky", desc: "Plnokeramické a zirkonové korunky s dokonalou estetikou. Přesné barevné přizpůsobení sousedním zubům." },
  { icon: "✨", title: "Fazety & bonding", desc: "Ultratenkí keramické fazety pro dokonalý úsměv. Korekce barvy a tvaru bez výrazné preparace." },
  { icon: "🔩", title: "Implantátové práce", desc: "Korunky, můstky a náhrady na implantátech. Kompatibilní se všemi hlavními systémy." },
  { icon: "⚙️", title: "Snímatelné náhrady", desc: "Částečné i totální snímatelné náhrady a kombinované práce s kovovými skelety." },
  { icon: "🏗️", title: "Můstky & fixní práce", desc: "Fixní keramické a kombinované můstky ve spolupráci s ošetřujícím stomatologem." },
  { icon: "🔬", title: "CAD/CAM výroba", desc: "Digitální návrh a počítačem řízená výroba. Nejmodernější technologie pro maximální přesnost." },
];

const GALLERY = [
  {
    bg: "#EDE8E3",
    caption: "Plná keramika · zirkon",
    label: "Celokeramická práce",
    big: true,
    svg: (
      <svg width="72" height="72" viewBox="0 0 100 100" fill="none" opacity="0.26">
        <path d="M50 12 C35 12 22 22 22 37 C22 45 25 53 28 62 C31 72 33 82 40 87 C44 90 48 89 50 85 C52 89 56 90 60 87 C67 82 69 72 72 62 C75 53 78 45 78 37 C78 22 65 12 50 12Z" stroke="#4A7C6F" strokeWidth="2.5" fill="none" />
        <path d="M36 37 C36 29 42 24 50 24 C58 24 64 29 64 37" stroke="#4A7C6F" strokeWidth="2" fill="none" strokeLinecap="round" />
        <path d="M42 52 C42 49 46 47 50 47 C54 47 58 49 58 52 C58 55 55 57 50 57 C45 57 42 55 42 52Z" stroke="#B8A89A" strokeWidth="1.5" fill="none" />
      </svg>
    ),
  },
  {
    bg: "#E4EFED",
    caption: "Porcelánové fazety",
    svg: (
      <svg width="52" height="52" viewBox="0 0 72 72" fill="none" opacity="0.28">
        <ellipse cx="36" cy="36" rx="28" ry="20" stroke="#4A7C6F" strokeWidth="2" fill="none" />
        <path d="M20 36 L28 28 L36 36 L44 28 L52 36" stroke="#B8A89A" strokeWidth="1.5" fill="none" strokeLinecap="round" strokeLinejoin="round" />
        <circle cx="36" cy="36" r="5" stroke="#4A7C6F" strokeWidth="1.5" fill="none" />
      </svg>
    ),
  },
  {
    bg: "#F2EDEA",
    caption: "Fixní můstek",
    svg: (
      <svg width="52" height="52" viewBox="0 0 72 72" fill="none" opacity="0.28">
        <rect x="12" y="22" width="48" height="30" rx="4" stroke="#4A7C6F" strokeWidth="2" fill="none" />
        <path d="M12 34 L60 34 M26 22 L26 52 M46 22 L46 52" stroke="#4A7C6F" strokeWidth="1.5" />
        <circle cx="19" cy="15" r="4" stroke="#B8A89A" strokeWidth="1.5" fill="none" />
        <circle cx="36" cy="15" r="4" stroke="#B8A89A" strokeWidth="1.5" fill="none" />
        <circle cx="53" cy="15" r="4" stroke="#B8A89A" strokeWidth="1.5" fill="none" />
      </svg>
    ),
  },
  {
    bg: "#EAF0EE",
    caption: "Implantátová korunka",
    svg: (
      <svg width="52" height="52" viewBox="0 0 72 72" fill="none" opacity="0.28">
        <path d="M20 52 L20 32 Q20 20 36 20 Q52 20 52 32 L52 52" stroke="#4A7C6F" strokeWidth="2" fill="none" strokeLinecap="round" />
        <rect x="14" y="50" width="44" height="8" rx="2" stroke="#B8A89A" strokeWidth="1.5" fill="none" />
        <circle cx="36" cy="20" r="6" stroke="#4A7C6F" strokeWidth="1.5" fill="none" />
      </svg>
    ),
  },
  {
    bg: "#EDE8E8",
    caption: "Snímatelná náhrada",
    svg: (
      <svg width="52" height="52" viewBox="0 0 72 72" fill="none" opacity="0.28">
        <path d="M14 42 Q14 56 36 56 Q58 56 58 42 L58 32 Q58 20 36 20 Q14 20 14 32 Z" stroke="#4A7C6F" strokeWidth="2" fill="none" />
        <path d="M22 38 L50 38 M28 30 C28 26 32 24 36 24 C40 24 44 26 44 30" stroke="#B8A89A" strokeWidth="1.5" fill="none" strokeLinecap="round" />
      </svg>
    ),
  },
];

const CREDS = [
  { year: "2009", text: "Certifikace v oboru zubní technik, Brno" },
  { year: "2014", text: "Specializace CAD/CAM technologie" },
  { year: "2018", text: "Otevření vlastní laboratoře" },
  { year: "2022", text: "Rozšíření o digitální workflow" },
];

/* ── useAnimate hook ──────────────────────────────────── */
function useAnimate() {
  const ref = useRef(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) el.classList.add("visible");
      },
      { threshold: 0.08 },
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);
  return ref;
}

/* ── sub-components ───────────────────────────────────── */
function Animated({ tag: Tag = "div", className = "", style, children, delay }) {
  const ref = useAnimate();
  return (
    <Tag ref={ref} className={`animate ${className}`} style={{ ...style, animationDelay: delay ? `${delay}s` : undefined }}>
      {children}
    </Tag>
  );
}

function SectionEye({ children }) {
  return <div className="sec-eye">{children}</div>;
}
function SectionTitle({ children }) {
  return <h2 className="sec-title">{children}</h2>;
}

/* ─────────────────────────────────────────────────────── */
export default function ZubniLaborator() {
  const [formSent, setFormSent] = useState(false);
  const [form, setForm] = useState({ name: "", surname: "", email: "", phone: "", subject: "", message: "" });

  function handleSubmit(e) {
    e.preventDefault();
    if (!form.name.trim() || !form.email.trim()) {
      alert("Vyplňte prosím jméno a e-mail.");
      return;
    }
    setFormSent(true);
  }

  function handleChange(e) {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  }

  return (
    <>
      {/* NAV */}
      <nav className="nav">
        <div className="nav__inner">
          <a href="#" className="nav__logo">
            Martina Maťašovičová
            <span>Zubní Laboratoř</span>
          </a>
          <ul className="nav__links">
            <li>
              <a href="#sluzby">Služby</a>
            </li>
            <li>
              <a href="#galerie">Galerie</a>
            </li>
            <li>
              <a href="#o-nas">O nás</a>
            </li>
            <li>
              <a href="#kontakt">Kontakt</a>
            </li>
          </ul>
          <a href="#kontakt" className="nav__cta">
            Napsat nám
          </a>
        </div>
      </nav>

      {/* HERO */}
      <div className="hero" id="home">
        <div className="hero__bg">
          <svg width="100%" height="100%" viewBox="0 0 1400 900" preserveAspectRatio="xMidYMid slice" fill="none">
            <circle cx="1050" cy="130" r="380" stroke="rgba(74,124,111,0.07)" strokeWidth="1" />
            <circle cx="1050" cy="130" r="260" stroke="rgba(74,124,111,0.06)" strokeWidth="1" />
            <circle cx="1050" cy="130" r="140" stroke="rgba(74,124,111,0.08)" strokeWidth="1" />
            <line x1="0" y1="900" x2="700" y2="0" stroke="rgba(26,26,26,0.03)" strokeWidth="1" />
            <line x1="120" y1="900" x2="820" y2="0" stroke="rgba(26,26,26,0.025)" strokeWidth="1" />
          </svg>
        </div>
        <div className="hero__inner">
          <div className="hero__text">
            <div className="eyebrow">Precizní zubní laboratoř</div>
            <h1 className="hero__title">
              Umění
              <br />
              <strong>dokonalého</strong>
              <br />
              úsměvu
            </h1>
            <p className="hero__desc">Specializovaná zubní laboratoř s více než 15 lety zkušeností. Každá práce vyrobená s mimořádnou péčí, přesností a úctou k pacientovi.</p>
            <div className="hero__btns">
              <a href="#kontakt" className="btn">
                Kontaktovat nás
              </a>
              <a href="#sluzby" className="btn btn--ghost">
                Naše služby
              </a>
            </div>
          </div>
          <div className="hero__side">
            {PILLS.map((p) => (
              <div key={p.num} className="hero__pill">
                <span className="hero__pill-num">{p.num}</span>
                <div>
                  <div className="hero__pill-label">{p.label}</div>
                  <div className="hero__pill-sub">{p.sub}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* STATS */}
      <div className="stats">
        {STATS.map((s, i) => (
          <Animated key={s.label} className="stats__item" delay={i * 0.08}>
            <span className="stats__num">{s.num}</span>
            <span className="stats__label">{s.label}</span>
          </Animated>
        ))}
      </div>

      {/* SERVICES */}
      <section className="section services" id="sluzby">
        <div className="container">
          <Animated className="sec-head">
            <SectionEye>Co nabízíme</SectionEye>
            <SectionTitle>
              <strong>Naše</strong> služby
            </SectionTitle>
          </Animated>
          <div className="services__grid">
            {SERVICES.map((s, i) => (
              <Animated key={s.title} className="svc-card" delay={i * 0.07}>
                <div className="svc-card__icon">{s.icon}</div>
                <div className="svc-card__title">{s.title}</div>
                <p className="svc-card__desc">{s.desc}</p>
              </Animated>
            ))}
          </div>
        </div>
      </section>

      {/* GALLERY */}
      <section className="section gallery" id="galerie">
        <div className="container">
          <Animated className="sec-head">
            <SectionEye>Naše práce</SectionEye>
            <SectionTitle>
              <strong>Galerie</strong>
            </SectionTitle>
          </Animated>
          <div className="gallery__grid">
            {GALLERY.map((g, i) => (
              <div key={i} className="gallery__item">
                <div className="gallery__inner" style={{ background: g.bg, height: "100%" }}>
                  {g.svg}
                  {g.label && <span className="gallery__label">{g.label}</span>}
                </div>
                <div className="gallery__overlay">
                  <span className="gallery__caption">{g.caption}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ABOUT */}
      <section className="section about" id="o-nas">
        <div className="container">
          <div className="about__grid">
            <Animated>
              <div className="about__portrait">
                <svg width="110" height="140" viewBox="0 0 160 200" fill="none" opacity="0.16">
                  <circle cx="80" cy="70" r="40" stroke="white" strokeWidth="2" fill="none" />
                  <path d="M20 200 Q20 140 80 140 Q140 140 140 200" stroke="white" strokeWidth="2" fill="none" />
                </svg>
                <div className="about__portrait-name">
                  <span>Martina Maťašovičová</span>
                  <span>Zubní technička</span>
                </div>
              </div>
            </Animated>
            <Animated className="about__text">
              <SectionEye>O laboratoři</SectionEye>
              <h2 className="sec-title" style={{ marginBottom: "22px" }}>
                Preciznost
                <br />
                <strong>a vášeň</strong> pro detail
              </h2>
              <p>Naše laboratoř vznikla z přesvědčení, že každý pacient si zaslouží zubní práci, která je nejen funkční, ale skutečně krásná.</p>
              <p>Pracujeme s nejmodernějšími materiály a technologiemi, přičemž každou práci přizpůsobujeme individuálním potřebám pacienta a požadavkům ošetřujícího stomatologa.</p>
              <p>Dlouholeté zkušenosti a neustálé vzdělávání nám umožňují nabízet výsledky, které překračují očekávání.</p>
              <div className="about__creds">
                {CREDS.map((c) => (
                  <div key={c.year} className="about__cred">
                    <span className="about__cred-year">{c.year}</span>
                    <span className="about__cred-text">{c.text}</span>
                  </div>
                ))}
              </div>
            </Animated>
          </div>
        </div>
      </section>

      {/* CONTACT */}
      <section className="section contact" id="kontakt">
        <div className="container">
          <Animated className="sec-head">
            <SectionEye>Napište nám</SectionEye>
            <SectionTitle>
              <strong>Kontakt</strong>
            </SectionTitle>
          </Animated>
          <div className="contact__grid">
            {/* Info */}
            <Animated className="contact__info">
              <h3>Zubní Laboratoř</h3>
              <div className="contact__row">
                <span className="contact__icon">📍</span>
                <div className="contact__detail">
                  <strong>Adresa</strong>
                  Nám. Republiky 12, 530 02 Pardubice
                  <br />
                  2. patro, č. 204
                </div>
              </div>
              <div className="contact__row">
                <span className="contact__icon">📞</span>
                <div className="contact__detail">
                  <strong>Telefon</strong>+420 123 456 789
                </div>
              </div>
              <div className="contact__row">
                <span className="contact__icon">✉️</span>
                <div className="contact__detail">
                  <strong>E-mail</strong>laborator@matasovicova.cz
                </div>
              </div>
              <div className="contact__hours">
                <div className="contact__hours-lbl">Provozní hodiny</div>
                <div className="contact__hours-row">
                  <span>Pondělí – Pátek</span>
                  <span>8:00 – 17:00</span>
                </div>
                <div className="contact__hours-row">
                  <span>Sobota</span>
                  <span>po domluvě</span>
                </div>
                <div className="contact__hours-row">
                  <span>Neděle</span>
                  <span>zavřeno</span>
                </div>
              </div>
            </Animated>

            {/* Form */}
            <Animated className="contact__form">
              {!formSent ? (
                <form onSubmit={handleSubmit} noValidate>
                  <div className="contact__form-title">Napište nám zprávu</div>
                  <div className="form-grid-2">
                    <div className="form-row">
                      <label>Jméno</label>
                      <input name="name" type="text" placeholder="Vaše jméno" value={form.name} onChange={handleChange} />
                    </div>
                    <div className="form-row">
                      <label>Příjmení</label>
                      <input name="surname" type="text" placeholder="Příjmení" value={form.surname} onChange={handleChange} />
                    </div>
                  </div>
                  <div className="form-row">
                    <label>E-mail</label>
                    <input name="email" type="email" placeholder="vas@email.cz" value={form.email} onChange={handleChange} />
                  </div>
                  <div className="form-row">
                    <label>Telefon</label>
                    <input name="phone" type="tel" placeholder="+420 000 000 000" value={form.phone} onChange={handleChange} />
                  </div>
                  <div className="form-row">
                    <label>Týká se</label>
                    <select name="subject" value={form.subject} onChange={handleChange}>
                      <option value="">Vyberte téma…</option>
                      <option>Keramické korunky</option>
                      <option>Fazety</option>
                      <option>Implantáty</option>
                      <option>Snímatelné náhrady</option>
                      <option>CAD/CAM výroba</option>
                      <option>Spolupráce – stomatolog</option>
                      <option>Jiné</option>
                    </select>
                  </div>
                  <div className="form-row">
                    <label>Zpráva</label>
                    <textarea name="message" placeholder="Popište váš požadavek nebo dotaz…" value={form.message} onChange={handleChange} />
                  </div>
                  <button type="submit" className="btn--send">
                    Odeslat zprávu
                  </button>
                </form>
              ) : (
                <div className="form-success">
                  <div className="form-success__icon">✓</div>
                  <div className="form-success__title">Zpráva odeslána</div>
                  <div className="form-success__sub">Ozveme se vám do jednoho pracovního dne.</div>
                </div>
              )}
            </Animated>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="footer">
        <div className="footer__inner">
          <span className="footer__logo">Martina Maťašovičová · Zubní Laboratoř</span>
          <nav className="footer__links">
            <a href="#sluzby">Služby</a>
            <a href="#galerie">Galerie</a>
            <a href="#o-nas">O nás</a>
            <a href="#kontakt">Kontakt</a>
          </nav>
          <span className="footer__copy">© 2026 · Všechna práva vyhrazena</span>
        </div>
      </footer>
    </>
  );
}
