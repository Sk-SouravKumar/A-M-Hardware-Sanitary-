import React, { useState, useEffect, useMemo, useRef } from "react";

/* ────────────────────────────────────────────────────────────────
   EDIT EVERYTHING ABOUT YOUR SHOP HERE — nothing else needs changing.
   ──────────────────────────────────────────────────────────────── */
const SHOP = {
  name: "A&M Hardware & Sanitary",
  short: "Shree Balaji",
  since: "2004",
  phoneDisplay: "+91 98100 00000",
  phoneRaw: "919810000000",
  whatsapp: "919810000000",
  email: "sales@A&M Hardware & Sanitary.in",
  addressLine1: "Parsa Bazzar Thana ",
  addressLine2: "Parsa, Patna 84453",
  hours: "Mon–Sat 9:30 am – 8:00 pm · Sun till 2:00 pm",
  gst: "07AAXXX0000X1Z5",
  mapQuery: "Punpun, Patna",
};

const BRANDS = [
  "Kajaria", "Somany", "Jaquar", "Cera", "Hindware", "Ashirvad", "Astral",
  "Supreme", "Havells", "Anchor", "Legrand", "Polycab", "Finolex", "Nirali", "Prayag",
];

/* ── Tile finishes, drawn in CSS so the page carries no image weight ── */
const FINISHES = [
  {
    id: "statuario",
    name: "Statuario glazed vitrified",
    code: "GVT-600",
    size: "600 × 600 mm",
    finish: "Polished",
    use: "Living rooms, showroom floors, lobbies",
    note: "Nano-polished, so tea and turmeric wipe off instead of staining.",
    cols: 2, rows: 2,
    pattern: {
      backgroundColor: "#F3F2EE",
      backgroundImage:
        "linear-gradient(112deg, transparent 46%, rgba(108,118,124,.55) 47%, transparent 48.6%), linear-gradient(97deg, transparent 61%, rgba(120,128,132,.3) 62%, transparent 63.4%), linear-gradient(141deg, transparent 21%, rgba(150,156,158,.34) 22%, transparent 23.4%), linear-gradient(160deg, rgba(255,255,255,.9), rgba(214,218,216,.35))",
    },
  },
  {
    id: "terrazzo",
    name: "Terrazzo look porcelain",
    code: "POR-800",
    size: "800 × 800 mm",
    finish: "Matt",
    use: "Kitchens, cafés, retail counters",
    note: "Chips in the print hide real-world scuffing better than a plain matt.",
    cols: 2, rows: 2,
    pattern: {
      backgroundColor: "#E9E5DC",
      backgroundImage:
        "radial-gradient(circle at 12% 22%, #47525C 0 3px, transparent 4px), radial-gradient(circle at 68% 14%, #C08A3E 0 2.5px, transparent 3.5px), radial-gradient(circle at 34% 62%, #8D9B93 0 3.5px, transparent 4.5px), radial-gradient(circle at 84% 72%, #47525C 0 2px, transparent 3px), radial-gradient(circle at 52% 88%, #B4A893 0 3px, transparent 4px), radial-gradient(circle at 22% 84%, #C08A3E 0 2px, transparent 3px)",
      backgroundSize: "58px 58px",
    },
  },
  {
    id: "wood",
    name: "Wood plank vitrified",
    code: "PLK-1200",
    size: "200 × 1200 mm",
    finish: "Rustic / carving",
    use: "Bedrooms, restaurants, dry areas",
    note: "Warmth of wood without the swelling in a Delhi monsoon.",
    cols: 4, rows: 1,
    pattern: {
      backgroundColor: "#9A6B41",
      backgroundImage:
        "repeating-linear-gradient(178deg, rgba(0,0,0,.15) 0 1px, transparent 1px 7px), repeating-linear-gradient(181deg, rgba(255,255,255,.08) 0 2px, transparent 2px 14px), linear-gradient(180deg, rgba(0,0,0,.14), rgba(255,255,255,.07))",
    },
  },
  {
    id: "subway",
    name: "Gloss ceramic subway",
    code: "WAL-3060",
    size: "300 × 600 mm",
    finish: "High gloss",
    use: "Kitchen backsplash, bathroom walls",
    note: "Wall-rated only — never specify this for a floor.",
    cols: 2, rows: 4,
    pattern: {
      backgroundColor: "#F4F6F5",
      backgroundImage:
        "linear-gradient(158deg, rgba(255,255,255,.95) 0%, rgba(226,233,231,.55) 55%, rgba(198,208,205,.5) 100%)",
    },
  },
  {
    id: "mosaic",
    name: "Penny-round mosaic",
    code: "MOS-300",
    size: "300 × 300 mm sheet",
    finish: "Glossy on mesh",
    use: "Shower niches, feature walls, counters",
    note: "Extra grout lines mean extra grip — good inside a wet shower.",
    cols: 2, rows: 2,
    pattern: {
      backgroundColor: "#1E5F66",
      backgroundImage:
        "radial-gradient(circle at 50% 50%, #E2E9E6 46%, transparent 48%), radial-gradient(circle at 50% 50%, #A9BDB9 46%, transparent 48%)",
      backgroundSize: "17px 17px, 17px 17px",
      backgroundPosition: "0 0, 8.5px 8.5px",
    },
  },
  {
    id: "antiskid",
    name: "Anti-skid bathroom floor",
    code: "ASK-3030",
    size: "300 × 300 mm",
    finish: "Matt, R10 grip",
    use: "Bathroom and toilet floors, balconies",
    note: "The one tile you should never swap for something prettier.",
    cols: 3, rows: 3,
    pattern: {
      backgroundColor: "#CFC7B8",
      backgroundImage:
        "radial-gradient(circle at 30% 30%, rgba(255,255,255,.55), transparent 62%), radial-gradient(circle at 74% 72%, rgba(0,0,0,.16), transparent 58%), repeating-linear-gradient(45deg, rgba(0,0,0,.05) 0 2px, transparent 2px 6px)",
    },
  },
  {
    id: "concrete",
    name: "Concrete look porcelain",
    code: "CON-600",
    size: "600 × 1200 mm",
    finish: "Satin matt",
    use: "Offices, showrooms, commercial floors",
    note: "Heavy commercial traffic rating — our most specified slab for shops.",
    cols: 2, rows: 2,
    pattern: {
      backgroundColor: "#B9BCB8",
      backgroundImage:
        "radial-gradient(circle at 28% 26%, rgba(255,255,255,.55), transparent 60%), radial-gradient(circle at 78% 74%, rgba(0,0,0,.18), transparent 55%), radial-gradient(circle at 55% 55%, rgba(0,0,0,.06), transparent 40%)",
    },
  },
  {
    id: "granite",
    name: "Charcoal granite double-charge",
    code: "DBL-600",
    size: "600 × 600 mm",
    finish: "Double charge, matt",
    use: "Staircases, parking, factory floors",
    note: "Colour runs 3–4 mm deep, so grinding it down won't show a different tile.",
    cols: 3, rows: 3,
    pattern: {
      backgroundColor: "#39424A",
      backgroundImage:
        "radial-gradient(circle at 20% 30%, rgba(255,255,255,.24) 0 1.5px, transparent 2px), radial-gradient(circle at 62% 70%, rgba(255,255,255,.17) 0 1px, transparent 1.7px), radial-gradient(circle at 84% 24%, rgba(255,255,255,.2) 0 1.2px, transparent 2px), radial-gradient(circle at 40% 84%, rgba(192,138,62,.3) 0 1px, transparent 1.6px)",
      backgroundSize: "15px 15px",
    },
  },
];

const CATEGORIES = [
  { icon: "tile", title: "Tiles & flooring", spec: "300×300 → 800×1600 · ceramic, GVT, double-charge", copy: "Floor, wall, anti-skid and parking tiles from the mills we stock in depth, not by special order." },
  { icon: "basin", title: "Sanitaryware", spec: "Wall-hung · one-piece · counter-top", copy: "Basins, WCs, cisterns, urinals and seat covers in vitreous china, with the fittings that match them." },
  { icon: "faucet", title: "Faucets & fixtures", spec: "35 mm & 40 mm cartridge · CP finish", copy: "Basin mixers, sink taps, diverters, health faucets, angle valves and full concealed shower systems." },
  { icon: "pipe", title: "Plumbing & pipes", spec: "CPVC · UPVC · SWR · ISI marked", copy: "Pipes, elbows, tees, tank connectors, traps and solvent cement — cut to length at the counter." },
  { icon: "switch", title: "Electrical hardware", spec: "6A / 16A · 1–12 module · MCB DBs", copy: "Modular switches, sockets, plates, distribution boards, MCBs, wires, fans, and LED fittings." },
  { icon: "sink", title: "Kitchen fittings", spec: "SS 304 · satin & matt finish", copy: "Sinks, drainboards, waste couplings, pull-out mixers, RO taps and under-counter hardware." },
];

const PRODUCTS = [
  { icon: "faucet", name: "Single-lever basin mixer", spec: "Chrome · 35 mm ceramic cartridge · 10-yr cartridge warranty", rooms: ["bathroom", "toilet"], segment: "both" },
  { icon: "basin", name: "Wall-hung wash basin", spec: "560 × 430 mm · glazed vitreous china · with pillar cock", rooms: ["bathroom", "toilet"], segment: "both" },
  { icon: "wc", name: "Rimless wall-hung WC", spec: "Concealed cistern · soft-close seat · dual flush 3/6 L", rooms: ["toilet"], segment: "both" },
  { icon: "shower", name: 'Overhead rain shower, 8"', spec: "SS 304 face · silicone anti-clog nozzles · brass arm", rooms: ["bathroom"], segment: "both" },
  { icon: "sink", name: "Single-bowl sink with drainboard", spec: 'SS 304 · 37 × 18 in · satin finish · sound-deadened', rooms: ["kitchen"], segment: "both" },
  { icon: "faucet", name: "Pull-out kitchen sink mixer", spec: "Hot & cold · 1.5 m braided hose · two spray modes", rooms: ["kitchen"], segment: "domestic" },
  { icon: "pipe", name: "CPVC pipes & fittings", spec: '½" – 2" · SDR 11 · rated for 93 °C hot water', rooms: ["kitchen", "bathroom", "toilet"], segment: "both" },
  { icon: "drain", name: "SWR drainage pipes & traps", spec: "75 / 110 mm · ISI marked · with floor traps and cowls", rooms: ["toilet", "bathroom"], segment: "both" },
  { icon: "switch", name: "Modular switches & sockets", spec: "6A / 16A · 1 to 12 module plates · polycarbonate", rooms: ["kitchen", "bathroom", "toilet"], segment: "both" },
  { icon: "board", name: "MCB distribution boards", spec: "4 – 16 way · double door · with RCCB provision", rooms: ["kitchen", "bathroom", "toilet"], segment: "commercial" },
  { icon: "geyser", name: "Storage water heater, 15 L / 25 L", spec: "5-star · glass-lined tank · 8 bar pressure rated", rooms: ["bathroom"], segment: "domestic" },
  { icon: "mirror", name: "Mirror cabinet & glass shelves", spec: "600 × 750 mm · anti-fog · soft-close doors", rooms: ["bathroom", "toilet"], segment: "domestic" },
  { icon: "faucet", name: "Concealed diverter & body spray", spec: "3-way · 40 mm cartridge · full brass body", rooms: ["bathroom"], segment: "commercial" },
  { icon: "wire", name: "FR-LSH copper wires & cables", spec: "1.0 – 4.0 sq mm · flame retardant · 90 m coils", rooms: ["kitchen", "bathroom", "toilet"], segment: "both" },
  { icon: "drain", name: "SS floor drain & grating", spec: "SS 304 · 5 × 5 in · anti-cockroach insert", rooms: ["toilet", "bathroom"], segment: "both" },
  { icon: "wc", name: "Urinal with sensor flush", spec: "Wall-mounted · 12 V sensor · for offices and malls", rooms: ["toilet"], segment: "commercial" },
];

const PROCESS = [
  { n: "01", t: "Send your list", d: "Drop a BOQ, an architect's drawing, or a photo of a handwritten list on WhatsApp. Room-by-room is enough." },
  { n: "02", t: "Get a rate list in 24 hours", d: "Item-wise rates with brand options at three price points, so you can decide where to spend and where to save." },
  { n: "03", t: "Delivery to site", d: "Same-day within Delhi, next-day across NCR. Tiles come palletised with 5% extra for cutting wastage." },
  { n: "04", t: "After the sale", d: "Breakage replaced against a photo. Warranty cards registered by us. Plumber and tile-layer contacts on request." },
];

const WHY = [
  { icon: "tile", t: "Stocked, not ordered", d: "Around 400 running SKUs sit in the godown. If it is on the shelf you take it home the same day." },
  { icon: "board", t: "One bill for everything", d: "Tiles, sanitaryware, pipes and electricals on a single GST invoice — no chasing four different shops." },
  { icon: "faucet", t: "Trade rates for contractors", d: "Slab pricing for builders, plumbers and interior contractors, with running accounts for regular sites." },
  { icon: "shower", t: "We tell you what not to buy", d: "Twenty years across Delhi bathrooms teaches you which fittings come back for repair. We say so." },
];

const TESTIMONIALS = [
  { q: "We did 22 flats in Dwarka through them. Rates held for the whole project and the tile lots matched across every floor.", n: "Rakesh Yadav", r: "Site contractor, Dwarka Sector 12" },
  { q: "I walked in with a photo of my bathroom and left with the whole list — taps, basin, drain, even the right pipe size.", n: "Meenu Sharma", r: "Homeowner, Janakpuri" },
  { q: "Their delivery reached the site before my mason did. That has never happened to me before.", n: "Imran Qureshi", r: "Plumbing contractor" },
];

/* ── Line icons, drawn to a common 24-grid ── */
function Icon({ name, size = 24, className = "" }) {
  const p = {
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 1.5,
    strokeLinecap: "round",
    strokeLinejoin: "round",
  };
  const shapes = {
    tile: (<g {...p}><rect x="3" y="3" width="8" height="8" rx="1" /><rect x="13" y="3" width="8" height="8" rx="1" /><rect x="3" y="13" width="8" height="8" rx="1" /><rect x="13" y="13" width="8" height="8" rx="1" /></g>),
    faucet: (<g {...p}><path d="M5 21h14" /><path d="M12 21v-7" /><path d="M9.5 14h5" /><path d="M12 11V8h4a4 4 0 0 1 4 4v1" /><path d="M8 8h8" /><path d="M12 8V5" /></g>),
    basin: (<g {...p}><path d="M3 10h18" /><path d="M4.5 10a7.5 7.5 0 0 0 15 0" /><path d="M12 17.5V21" /><path d="M12 10V6a2 2 0 0 1 2-2h2" /></g>),
    wc: (<g {...p}><path d="M6 3v7" /><path d="M4 10h11a5 5 0 0 1-5 5H9a5 5 0 0 1-5-5Z" /><path d="M8.5 15 7 21h6" /><path d="M15 3h4v7h-4" /></g>),
    shower: (<g {...p}><path d="M12 3v4" /><path d="M6 11a6 6 0 0 1 12 0Z" /><path d="M8 15v1.5" /><path d="M12 15v3" /><path d="M16 15v1.5" /><path d="M10 19v1.5" /><path d="M14 19v1.5" /></g>),
    pipe: (<g {...p}><path d="M3 7h6a5 5 0 0 1 5 5v9" /><path d="M2 5v4" /><path d="M12 21h4" /><path d="M9 7v-.5" /><path d="M18 4h4" /><path d="M20 4v6a3 3 0 0 1-3 3h-3" /></g>),
    switch: (<g {...p}><rect x="4" y="3" width="16" height="18" rx="2" /><rect x="8" y="7" width="8" height="10" rx="1.5" /><path d="M12 7v5" /></g>),
    sink: (<g {...p}><path d="M3 11h18v3a4 4 0 0 1-4 4H7a4 4 0 0 1-4-4Z" /><path d="M12 11V8a3 3 0 0 1 3-3h2" /><path d="M17 5V3" /><path d="M7 14h2" /></g>),
    board: (<g {...p}><rect x="3" y="4" width="18" height="16" rx="2" /><path d="M3 9h18" /><path d="M8 13v3" /><path d="M12 13v3" /><path d="M16 13v3" /></g>),
    geyser: (<g {...p}><rect x="5" y="3" width="14" height="14" rx="4" /><path d="M9 17v4" /><path d="M15 17v4" /><path d="M12 7v3" /><path d="M9.5 12h5" /></g>),
    mirror: (<g {...p}><rect x="5" y="2.5" width="14" height="14" rx="7" /><path d="M9 6.5a5 5 0 0 0-2 4" /><path d="M8 20h8" /><path d="M12 16.5V20" /></g>),
    wire: (<g {...p}><path d="M3 8c3 0 3 8 6 8s3-8 6-8 3 8 6 8" /><path d="M3 19h18" /></g>),
    drain: (<g {...p}><circle cx="12" cy="12" r="8" /><path d="M8 9h8" /><path d="M7.5 12h9" /><path d="M8 15h8" /></g>),
  };
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} className={className} aria-hidden="true">
      {shapes[name] || shapes.tile}
    </svg>
  );
}

/* ── A finish shown the way it actually gets laid: tiles with grout between ── */
function TilePlate({ finish, big = false }) {
  const cells = finish.cols * finish.rows;
  return (
    <div
      className={"hw-plate" + (big ? " hw-plate--big" : "")}
      style={{
        gridTemplateColumns: `repeat(${finish.cols}, 1fr)`,
        gridTemplateRows: `repeat(${finish.rows}, 1fr)`,
      }}
    >
      {Array.from({ length: cells }).map((_, i) => (
        <span key={i} className="hw-plate__t" style={finish.pattern} />
      ))}
    </div>
  );
}

export default function HardwareShop() {
  const [menu, setMenu] = useState(false);
  const [activeFinish, setActiveFinish] = useState(FINISHES[0]);
  const [room, setRoom] = useState("all");
  const [segment, setSegment] = useState("all");
  const [form, setForm] = useState({ name: "", phone: "", need: "Tiles & flooring", msg: "" });
  const [sent, setSent] = useState(false);
  const [err, setErr] = useState("");
  const contactRef = useRef(null);

  /* scroll reveal, switched off when the visitor asks for less motion */
  useEffect(() => {
    const reduce = window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
    const els = Array.from(document.querySelectorAll(".hw-rev"));
    if (reduce || !("IntersectionObserver" in window)) {
      els.forEach((e) => e.classList.add("is-in"));
      return;
    }
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => {
        if (e.isIntersecting) { e.target.classList.add("is-in"); io.unobserve(e.target); }
      }),
      { threshold: 0.1, rootMargin: "0px 0px -40px 0px" }
    );
    els.forEach((e) => io.observe(e));
    return () => io.disconnect();
  }, []);

  const shown = useMemo(
    () => PRODUCTS.filter(
      (pr) =>
        (room === "all" || pr.rooms.includes(room)) &&
        (segment === "all" || pr.segment === segment || pr.segment === "both")
    ),
    [room, segment]
  );

  const waLink = useMemo(() => {
    const body = `Hello ${SHOP.short}, I am ${form.name || "…"}.
Requirement: ${form.need}
${form.msg ? "Details: " + form.msg : ""}
Please share rates. My number is ${form.phone || "…"}.`;
    return `https://wa.me/${SHOP.whatsapp}?text=${encodeURIComponent(body)}`;
  }, [form]);

  const go = (id) => {
    setMenu(false);
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  const enquire = (name) => {
    setForm((f) => ({ ...f, need: "Something else", msg: `I want rates for: ${name}` }));
    setSent(false);
    contactRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  const submit = () => {
    if (form.name.trim().length < 2) return setErr("Add your name so we know who to call back.");
    if (form.phone.replace(/\D/g, "").length < 10) return setErr("Add a 10-digit phone number.");
    setErr("");
    setSent(true);
  };

  return (
    <div className="hw">
      <style>{CSS}</style>

      {/* ── utility bar ── */}
      <div className="hw-util">
        <div className="hw-wrap hw-util__in">
          <span className="mono">Serving Patna since {SHOP.since}</span>
          <span className="hw-util__r mono">
            <a href={`tel:${SHOP.phoneRaw}`}>{SHOP.phoneDisplay}</a>
            <i className="hw-dot" />
            <a href={`mailto:${SHOP.email}`}>{SHOP.email}</a>
          </span>
        </div>
      </div>

      {/* ── header ── */}
      <header className="hw-head">
        <div className="hw-wrap hw-head__in">
          <button className="hw-brand" onClick={() => go("top")}>
            <span className="hw-mark" aria-hidden="true"><i /><i /><i /><i /></span>
            <span className="hw-brand__txt">
              <strong>{SHOP.name}</strong>
              <em className="mono">Tiles · Sanitary · Plumbing · Electrical</em>
            </span>
          </button>

          <nav className={"hw-nav" + (menu ? " is-open" : "")}>
            {[["categories", "What we stock"], ["tiles", "Tile finishes"], ["catalogue", "Catalogue"],
              ["trade", "For contractors"], ["visit", "Visit us"]].map(([id, label]) => (
              <button key={id} onClick={() => go(id)}>{label}</button>
            ))}
            <button className="hw-btn hw-btn--brass hw-nav__cta" onClick={() => go("contact")}>Get a quote</button>
          </nav>

          <button className="hw-burger" onClick={() => setMenu((m) => !m)} aria-label="Menu" aria-expanded={menu}>
            <span /><span /><span />
          </button>
        </div>
      </header>

      {/* ── hero: a tile wall with the headline recessed into it ── */}
      <section className="hw-hero" id="top">
        <div className="hw-wall" aria-hidden="true">
          {Array.from({ length: 72 }).map((_, i) => (
            <span key={i} className="hw-wall__t" style={{ opacity: 0.5 + ((i * 37) % 11) / 22 }} />
          ))}
          <span className="hw-wall__sweep" />
        </div>

        <div className="hw-wrap hw-hero__in">
          <div className="hw-recess hw-rev">
            <p className="mono hw-eyebrow">Retail &amp; trade counter · Uttam Nagar</p>
            <h1>
              Tiles, taps and<br />everything in between.
            </h1>
            <p className="hw-hero__sub">
              One counter for the bathroom, the kitchen and the toilet — floor tiles to the last
              angle valve. We supply homes finishing one flat and contractors finishing forty.
            </p>
            <div className="hw-hero__btns">
              <button className="hw-btn hw-btn--brass" onClick={() => go("catalogue")}>See the catalogue</button>
              <a className="hw-btn hw-btn--line" href={`https://wa.me/${SHOP.whatsapp}`} target="_blank" rel="noreferrer">
                Send your list on WhatsApp
              </a>
            </div>
          </div>

          <ul className="hw-facts hw-rev">
            {[["400+", "SKUs kept in stock"], ["40+", "brands on the shelf"], ["Same day", "delivery inside Delhi"]].map(([a, b]) => (
              <li key={a}><strong>{a}</strong><span className="mono">{b}</span></li>
            ))}
          </ul>
        </div>
      </section>

      {/* ── brand ticker ── */}
      <div className="hw-ticker" aria-label="Brands we stock">
        <div className="hw-ticker__row">
          {[...BRANDS, ...BRANDS].map((b, i) => (
            <span key={i} className="mono">{b}<i className="hw-dot" /></span>
          ))}
        </div>
      </div>

      {/* ── categories ── */}
      <section className="hw-sec" id="categories">
        <div className="hw-wrap">
          <header className="hw-shead hw-rev">
            <p className="mono hw-eyebrow">What we stock</p>
            <h2>Six counters, one shop</h2>
            <p className="hw-lede">
              A bathroom needs about nine trades' worth of material. Here is all of it, kept under one roof
              so your mason isn't waiting on a delivery from somewhere else.
            </p>
          </header>

          <div className="hw-cats">
            {CATEGORIES.map((c) => (
              <article key={c.title} className="hw-cat hw-rev">
                <span className="hw-cat__ic"><Icon name={c.icon} size={26} /></span>
                <h3>{c.title}</h3>
                <p className="mono hw-cat__spec">{c.spec}</p>
                <p>{c.copy}</p>
                <button className="hw-link" onClick={() => go("catalogue")}>Browse<i>→</i></button>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* ── tile sample board ── */}
      <section className="hw-sec hw-sec--board" id="tiles">
        <div className="hw-wrap">
          <header className="hw-shead hw-rev">
            <p className="mono hw-eyebrow">Sample board</p>
            <h2>A tile is never seen alone</h2>
            <p className="hw-lede">
              So we show every finish laid with its grout lines, the way it will look on your floor.
              Tap a sample to see the size, the finish and where it belongs.
            </p>
          </header>

          <div className="hw-board hw-rev">
            <div className="hw-board__strip" role="tablist" aria-label="Tile finishes">
              {FINISHES.map((f) => (
                <button
                  key={f.id}
                  role="tab"
                  aria-selected={activeFinish.id === f.id}
                  className={"hw-chip" + (activeFinish.id === f.id ? " is-on" : "")}
                  onClick={() => setActiveFinish(f)}
                >
                  <TilePlate finish={f} />
                  <span className="mono">{f.code}</span>
                </button>
              ))}
            </div>

            <div className="hw-board__view">
              <div className="hw-board__plate" key={activeFinish.id}>
                <TilePlate finish={activeFinish} big />
              </div>
              <div className="hw-board__meta">
                <p className="mono hw-eyebrow">{activeFinish.code}</p>
                <h3>{activeFinish.name}</h3>
                <dl>
                  <div><dt className="mono">Size</dt><dd>{activeFinish.size}</dd></div>
                  <div><dt className="mono">Finish</dt><dd>{activeFinish.finish}</dd></div>
                  <div><dt className="mono">Best for</dt><dd>{activeFinish.use}</dd></div>
                </dl>
                <p className="hw-board__note">{activeFinish.note}</p>
                <button className="hw-btn hw-btn--dark" onClick={() => enquire(activeFinish.name + " (" + activeFinish.code + ")")}>
                  Ask for the rate
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── catalogue ── */}
      <section className="hw-sec" id="catalogue">
        <div className="hw-wrap">
          <header className="hw-shead hw-rev">
            <p className="mono hw-eyebrow">Catalogue</p>
            <h2>Filter it down to your room</h2>
            <p className="hw-lede">
              Sixteen of the lines we move most. Rates depend on the brand and the quantity, so ask
              and we will send the sheet — no inflated list price on the website.
            </p>
          </header>

          <div className="hw-filters hw-rev">
            <div className="hw-filter">
              <span className="mono">Room</span>
              {[["all", "Everything"], ["kitchen", "Kitchen"], ["bathroom", "Bathroom"], ["toilet", "Toilet"]].map(([v, l]) => (
                <button key={v} className={"hw-pill" + (room === v ? " is-on" : "")} onClick={() => setRoom(v)}>{l}</button>
              ))}
            </div>
            <div className="hw-filter">
              <span className="mono">Use</span>
              {[["all", "Both"], ["domestic", "Domestic"], ["commercial", "Commercial"]].map(([v, l]) => (
                <button key={v} className={"hw-pill" + (segment === v ? " is-on" : "")} onClick={() => setSegment(v)}>{l}</button>
              ))}
            </div>
            <span className="mono hw-count">{shown.length} items</span>
          </div>

          {shown.length === 0 ? (
            <p className="hw-empty">Nothing matches that pair yet. Widen one filter, or ask us directly — the shelf holds more than the website.</p>
          ) : (
            <div className="hw-grid">
              {shown.map((pr) => (
                <article key={pr.name} className="hw-card hw-pop">
                  <span className="hw-card__ic"><Icon name={pr.icon} size={30} /></span>
                  <h3>{pr.name}</h3>
                  <p className="mono">{pr.spec}</p>
                  <footer>
                    <span className={"hw-tag" + (pr.segment === "commercial" ? " hw-tag--c" : "")}>
                      {pr.segment === "both" ? "Domestic + commercial" : pr.segment === "commercial" ? "Commercial" : "Domestic"}
                    </span>
                    <button className="hw-link" onClick={() => enquire(pr.name)}>Ask rate<i>→</i></button>
                  </footer>
                </article>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* ── contractors ── */}
      <section className="hw-sec hw-sec--dark" id="trade">
        <div className="hw-wrap">
          <div className="hw-trade">
            <header className="hw-rev">
              <p className="mono hw-eyebrow">For builders, plumbers and interior contractors</p>
              <h2>Supply a whole site<br />without four phone calls</h2>
              <p className="hw-lede">
                Bulk rates, running accounts, GST invoicing and delivery straight to the site gate.
                Tile lots reserved so floor eleven matches floor two.
              </p>
            </header>
            <ol className="hw-steps">
              {PROCESS.map((s) => (
                <li key={s.n} className="hw-rev">
                  <span className="mono">{s.n}</span>
                  <h3>{s.t}</h3>
                  <p>{s.d}</p>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      {/* ── why us ── */}
      <section className="hw-sec" id="about">
        <div className="hw-wrap">
          <header className="hw-shead hw-rev">
            <p className="mono hw-eyebrow">Why people come back</p>
            <h2>A hardware shop, not a warehouse</h2>
            <p className="hw-lede">
              {SHOP.short} has been on the same market road since {SHOP.since}. In that time the tiles changed
              size four times and the taps went from cast brass to ceramic cartridges — the counter advice didn't.
            </p>
          </header>
          <div className="hw-why">
            {WHY.map((w) => (
              <article key={w.t} className="hw-rev">
                <span className="hw-why__ic"><Icon name={w.icon} size={22} /></span>
                <h3>{w.t}</h3>
                <p>{w.d}</p>
              </article>
            ))}
          </div>

          <div className="hw-quotes">
            {TESTIMONIALS.map((t) => (
              <figure key={t.n} className="hw-rev">
                <blockquote>{t.q}</blockquote>
                <figcaption><strong>{t.n}</strong><span className="mono">{t.r}</span></figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      {/* ── visit + enquiry ── */}
      <section className="hw-sec hw-sec--contact" id="visit" ref={contactRef}>
        <div className="hw-wrap hw-contact" id="contact">
          <div className="hw-rev">
            <p className="mono hw-eyebrow">Visit the counter</p>
            <h2>Come see it laid out</h2>
            <p className="hw-lede">
              Samples are on display, and you can carry a tile home to check it against your light before
              you commit to eleven boxes of it.
            </p>

            <ul className="hw-info">
              <li>
                <span className="mono">Shop</span>
                <p>{SHOP.addressLine1}<br />{SHOP.addressLine2}</p>
              </li>
              <li>
                <span className="mono">Hours</span>
                <p>{SHOP.hours}</p>
              </li>
              <li>
                <span className="mono">Phone</span>
                <p><a href={`tel:${SHOP.phoneRaw}`}>{SHOP.phoneDisplay}</a></p>
              </li>
              <li>
                <span className="mono">Email</span>
                <p><a href={`mailto:${SHOP.email}`}>{SHOP.email}</a></p>
              </li>
              <li>
                <span className="mono">GSTIN</span>
                <p>{SHOP.gst}</p>
              </li>
            </ul>

            <a
              className="hw-btn hw-btn--line"
              href={`https://www.google.com/maps/search/${encodeURIComponent(SHOP.mapQuery)}`}
              target="_blank" rel="noreferrer"
            >
              Open in Maps
            </a>
          </div>

          <div className="hw-form hw-rev">
            {!sent ? (
              <>
                <h3>Tell us what you need</h3>
                <p className="hw-form__sub">Fill this in and it becomes a WhatsApp message you can send in one tap.</p>

                <label><span className="mono">Your name</span>
                  <input value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} placeholder="Ramesh Kumar" />
                </label>

                <label><span className="mono">Phone</span>
                  <input value={form.phone} inputMode="tel" onChange={(e) => setForm({ ...form, phone: e.target.value })} placeholder="98100 00000" />
                </label>

                <label><span className="mono">What is it for</span>
                  <select value={form.need} onChange={(e) => setForm({ ...form, need: e.target.value })}>
                    {["Tiles & flooring", "Sanitaryware", "Faucets & fixtures", "Plumbing & pipes",
                      "Electrical hardware", "Kitchen fittings", "Full site supply", "Something else"].map((o) => (
                      <option key={o}>{o}</option>
                    ))}
                  </select>
                </label>

                <label><span className="mono">Details</span>
                  <textarea rows={3} value={form.msg} onChange={(e) => setForm({ ...form, msg: e.target.value })}
                    placeholder="2 bathrooms and a kitchen in Janakpuri, work starts next month." />
                </label>

                {err && <p className="hw-err">{err}</p>}
                <button className="hw-btn hw-btn--brass hw-btn--wide" onClick={submit}>Prepare my message</button>
              </>
            ) : (
              <div className="hw-done">
                <span className="mono">Ready to send</span>
                <h3>Here is your message</h3>
                <pre>{decodeURIComponent(waLink.split("text=")[1])}</pre>
                <a className="hw-btn hw-btn--brass hw-btn--wide" href={waLink} target="_blank" rel="noreferrer">
                  Send on WhatsApp
                </a>
                <button className="hw-link" onClick={() => setSent(false)}>Edit it first<i>→</i></button>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* ── footer ── */}
      <footer className="hw-foot">
        <div className="hw-wrap hw-foot__in">
          <div>
            <span className="hw-mark hw-mark--lg" aria-hidden="true"><i /><i /><i /><i /></span>
            <p className="hw-foot__name">{SHOP.name}</p>
            <p className="hw-foot__addr">{SHOP.addressLine1}, {SHOP.addressLine2}</p>
          </div>
          <div>
            <span className="mono">Stock</span>
            <ul>{CATEGORIES.map((c) => <li key={c.title}><button onClick={() => go("catalogue")}>{c.title}</button></li>)}</ul>
          </div>
          <div>
            <span className="mono">Shop</span>
            <ul>
              <li><button onClick={() => go("tiles")}>Tile finishes</button></li>
              <li><button onClick={() => go("trade")}>Contractor supply</button></li>
              <li><button onClick={() => go("about")}>About us</button></li>
              <li><button onClick={() => go("visit")}>Visit &amp; hours</button></li>
            </ul>
          </div>
          <div>
            <span className="mono">Reach us</span>
            <ul>
              <li><a href={`tel:${SHOP.phoneRaw}`}>{SHOP.phoneDisplay}</a></li>
              <li><a href={`mailto:${SHOP.email}`}>{SHOP.email}</a></li>
              <li><a href={`https://wa.me/${SHOP.whatsapp}`} target="_blank" rel="noreferrer">WhatsApp</a></li>
            </ul>
          </div>
        </div>
        <div className="hw-wrap hw-foot__bar mono">
          <span>© {new Date().getFullYear()} {SHOP.name}</span>
          <span>GSTIN {SHOP.gst}</span>
        </div>
      </footer>

      {/* ── persistent contact ── */}
      <a className="hw-float" href={`https://wa.me/${SHOP.whatsapp}`} target="_blank" rel="noreferrer" aria-label="WhatsApp us">
        <svg viewBox="0 0 24 24" width="26" height="26" fill="currentColor" aria-hidden="true">
          <path d="M12.04 2C6.6 2 2.2 6.4 2.2 11.84c0 1.74.46 3.44 1.32 4.94L2 22l5.36-1.4a9.8 9.8 0 0 0 4.68 1.2h.01c5.43 0 9.84-4.4 9.84-9.84S17.47 2 12.04 2Zm5.76 14.06c-.24.68-1.4 1.3-1.94 1.34-.5.05-.98.23-3.3-.7-2.78-1.1-4.53-3.95-4.67-4.13-.13-.18-1.1-1.47-1.1-2.8s.7-1.98.94-2.26c.25-.27.54-.34.72-.34l.52.01c.17 0 .4-.06.62.48.24.57.8 1.98.87 2.12.07.14.12.3.02.48-.1.18-.15.3-.29.46l-.44.5c-.14.14-.29.3-.13.6.17.27.74 1.22 1.6 1.98 1.09.98 2.02 1.28 2.3 1.42.29.14.45.12.62-.07.17-.2.72-.84.91-1.13.19-.29.38-.24.64-.14.26.09 1.67.78 1.95.93.29.14.48.21.55.33.07.12.07.7-.17 1.38Z" />
        </svg>
      </a>

      <div className="hw-mobilebar">
        <a href={`tel:${SHOP.phoneRaw}`}>Call the shop</a>
        <button onClick={() => go("contact")}>Get a quote</button>
      </div>
    </div>
  );
}

/* ────────────────────────────────────────────────────────────────
   Styles. Palette: wet-slate ink, porcelain, brass, tank-teal.
   Type: Bricolage Grotesque (display) / Instrument Sans (body) / DM Mono (specs).
   ──────────────────────────────────────────────────────────────── */
const CSS = `
@import url('https://fonts.googleapis.com/css2?family=Bricolage+Grotesque:opsz,wght@12..96,600;12..96,800&family=Instrument+Sans:wght@400;500;600&family=DM+Mono:wght@400;500&display=swap');

.hw *,.hw *::before,.hw *::after{box-sizing:border-box}
.hw{
  --ink:#141C24;--ink2:#1C2831;--ink3:#26333C;
  --porcelain:#EEF1EF;--paper:#F7F8F7;--grout:#C6CDC9;
  --brass:#C08A3E;--brass-lt:#E3B472;--water:#12626D;
  --muted:#5C6871;--line:rgba(20,28,36,.13);
  font-family:'Instrument Sans',system-ui,-apple-system,Segoe UI,sans-serif;
  color:var(--ink);background:var(--paper);line-height:1.6;
  -webkit-font-smoothing:antialiased;overflow-x:hidden;
}
.hw h1,.hw h2,.hw h3{font-family:'Bricolage Grotesque','Instrument Sans',sans-serif;font-weight:800;letter-spacing:-.025em;line-height:1.04;margin:0}
.hw h1{font-size:clamp(2.1rem,5.4vw,4.05rem)}
.hw h2{font-size:clamp(1.7rem,3.6vw,2.7rem)}
.hw h3{font-size:1.05rem;letter-spacing:-.01em;line-height:1.25}
.hw p{margin:0}
.hw button{font:inherit;color:inherit;background:none;border:0;cursor:pointer}
.hw a{color:inherit;text-decoration:none}
.hw ul,.hw ol,.hw dl{margin:0;padding:0;list-style:none}
.hw .mono{font-family:'DM Mono',ui-monospace,SFMono-Regular,monospace;font-size:11px;letter-spacing:.09em;text-transform:uppercase}
.hw :focus-visible{outline:2px solid var(--brass);outline-offset:3px;border-radius:2px}
.hw-wrap{max-width:1180px;margin:0 auto;padding:0 22px}
.hw-sec{padding:96px 0;scroll-margin-top:88px;position:relative}
.hw-dot{display:inline-block;width:3px;height:3px;background:currentColor;opacity:.5;margin:0 10px;vertical-align:middle;border-radius:0}

.hw-rev{opacity:0;transform:translateY(16px);transition:opacity .7s cubic-bezier(.2,.7,.3,1),transform .7s cubic-bezier(.2,.7,.3,1)}
.hw-rev.is-in{opacity:1;transform:none}
@keyframes hwPop{from{opacity:0;transform:translateY(10px)}to{opacity:1;transform:none}}
.hw-pop{animation:hwPop .4s ease both}
@media (prefers-reduced-motion:reduce){
  .hw-rev{opacity:1;transform:none;transition:none}
  .hw-pop,.hw-ticker__row,.hw-wall__sweep{animation:none!important}
}

/* eyebrow */
.hw-eyebrow{color:var(--brass);display:flex;align-items:center;gap:9px;margin-bottom:16px}
.hw-eyebrow::before{content:"";width:9px;height:9px;background:var(--brass);flex:none}
.hw-lede{color:var(--muted);max-width:62ch;margin-top:16px;font-size:1.02rem}
.hw-shead{margin-bottom:44px}

/* buttons */
.hw-btn{display:inline-flex;align-items:center;justify-content:center;gap:8px;padding:14px 24px;font-weight:600;font-size:.94rem;border:1.5px solid transparent;transition:transform .18s,background .18s,color .18s,border-color .18s}
.hw-btn:hover{transform:translateY(-2px)}
.hw-btn--brass{background:var(--brass);color:#171008}
.hw-btn--brass:hover{background:var(--brass-lt)}
.hw-btn--line{border-color:rgba(238,241,239,.35);color:var(--porcelain)}
.hw-btn--line:hover{border-color:var(--brass);color:var(--brass-lt)}
.hw-btn--dark{background:var(--ink);color:var(--porcelain)}
.hw-btn--dark:hover{background:var(--water)}
.hw-btn--wide{width:100%}
.hw-link{display:inline-flex;align-items:center;gap:7px;font-weight:600;font-size:.88rem;color:var(--water);border-bottom:1.5px solid transparent;padding-bottom:1px}
.hw-link i{font-style:normal;transition:transform .2s}
.hw-link:hover{border-color:var(--water)}
.hw-link:hover i{transform:translateX(4px)}

/* utility bar */
.hw-util{background:var(--ink);color:rgba(238,241,239,.72)}
.hw-util__in{display:flex;justify-content:space-between;align-items:center;height:38px;gap:16px}
.hw-util a:hover{color:var(--brass-lt)}
.hw-util__r{display:flex;align-items:center}
@media (max-width:760px){.hw-util__in > span:first-child{display:none}.hw-util__in{justify-content:center}}

/* header */
.hw-head{position:sticky;top:0;z-index:60;background:rgba(247,248,247,.93);backdrop-filter:blur(10px);border-bottom:1px solid var(--line)}
.hw-head__in{display:flex;align-items:center;justify-content:space-between;gap:20px;min-height:74px}
.hw-brand{display:flex;align-items:center;gap:13px;text-align:left}
.hw-mark{display:grid;grid-template-columns:1fr 1fr;gap:2px;width:30px;height:30px;flex:none}
.hw-mark i{background:var(--ink);display:block}
.hw-mark i:nth-child(2){background:var(--brass)}
.hw-mark i:nth-child(3){background:var(--water)}
.hw-mark--lg{width:38px;height:38px;margin-bottom:16px}
.hw-mark--lg i{background:var(--porcelain)}
.hw-mark--lg i:nth-child(2){background:var(--brass)}
.hw-mark--lg i:nth-child(3){background:#3E8E99}
.hw-brand__txt{display:flex;flex-direction:column;line-height:1.15}
.hw-brand__txt strong{font-family:'Bricolage Grotesque',sans-serif;font-size:1.02rem;letter-spacing:-.02em}
.hw-brand__txt em{font-style:normal;color:var(--muted);font-size:9.5px;margin-top:3px}
.hw-nav{display:flex;align-items:center;gap:26px}
.hw-nav > button:not(.hw-nav__cta){font-size:.92rem;font-weight:500;color:var(--ink);position:relative;padding:4px 0}
.hw-nav > button:not(.hw-nav__cta)::after{content:"";position:absolute;left:0;bottom:0;height:1.5px;width:0;background:var(--brass);transition:width .22s}
.hw-nav > button:not(.hw-nav__cta):hover::after{width:100%}
.hw-nav__cta{padding:11px 20px}
.hw-burger{display:none;flex-direction:column;gap:5px;padding:8px}
.hw-burger span{width:22px;height:1.6px;background:var(--ink);display:block}
@media (max-width:940px){
  .hw-burger{display:flex}
  .hw-nav{position:absolute;top:100%;left:0;right:0;background:var(--paper);flex-direction:column;align-items:stretch;gap:0;padding:0 22px;max-height:0;overflow:hidden;border-bottom:1px solid transparent;transition:max-height .3s ease,padding .3s ease}
  .hw-nav.is-open{max-height:420px;padding:10px 22px 20px;border-bottom-color:var(--line)}
  .hw-nav > button{text-align:left;padding:14px 0;border-bottom:1px solid var(--line)}
  .hw-nav__cta{margin-top:14px;justify-content:center}
  .hw-brand__txt em{display:none}
}

/* hero */
.hw-hero{position:relative;background:var(--ink);color:var(--porcelain);padding:96px 0 84px;overflow:hidden}
.hw-wall{position:absolute;inset:-2px;display:grid;grid-template-columns:repeat(12,1fr);grid-auto-rows:1fr;gap:3px;background:#0D141A}
.hw-wall__t{background:linear-gradient(157deg,rgba(238,241,239,.085),rgba(238,241,239,.015) 62%,rgba(18,98,109,.07))}
.hw-wall__sweep{position:absolute;inset:0;background:linear-gradient(105deg,transparent 34%,rgba(227,180,114,.13) 47%,rgba(238,241,239,.06) 52%,transparent 66%);transform:translateX(-60%);animation:hwSweep 13s ease-in-out infinite}
@keyframes hwSweep{0%,12%{transform:translateX(-70%)}60%,100%{transform:translateX(70%)}}
@media (max-width:760px){.hw-wall{grid-template-columns:repeat(6,1fr)}}
.hw-hero__in{position:relative;z-index:2}
.hw-recess{background:linear-gradient(180deg,rgba(13,20,26,.93),rgba(13,20,26,.86));border-left:4px solid var(--brass);padding:44px 44px 46px;max-width:770px;box-shadow:inset 0 1px 0 rgba(238,241,239,.09),0 30px 60px -30px rgba(0,0,0,.7)}
.hw-recess .hw-eyebrow{color:var(--brass-lt)}
.hw-hero__sub{color:rgba(238,241,239,.74);margin-top:22px;max-width:52ch;font-size:1.05rem}
.hw-hero__btns{display:flex;flex-wrap:wrap;gap:12px;margin-top:32px}
.hw-facts{display:flex;flex-wrap:wrap;gap:2px;margin-top:36px;max-width:770px}
.hw-facts li{flex:1 1 180px;background:rgba(13,20,26,.8);padding:20px 22px;display:flex;flex-direction:column;gap:5px}
.hw-facts strong{font-family:'Bricolage Grotesque',sans-serif;font-size:1.5rem;letter-spacing:-.02em}
.hw-facts .mono{color:rgba(238,241,239,.6)}
@media (max-width:620px){.hw-recess{padding:32px 24px 34px}}

/* ticker */
.hw-ticker{background:var(--ink2);color:rgba(238,241,239,.6);overflow:hidden;padding:15px 0;border-top:1px solid rgba(238,241,239,.08)}
.hw-ticker__row{display:flex;width:max-content;animation:hwSlide 46s linear infinite}
.hw-ticker__row span{display:flex;align-items:center;white-space:nowrap}
@keyframes hwSlide{to{transform:translateX(-50%)}}

/* categories */
.hw-cats{display:grid;grid-template-columns:repeat(3,1fr);gap:1px;background:var(--line)}
.hw-cat{background:var(--paper);padding:34px 30px 30px;display:flex;flex-direction:column;gap:12px;transition:background .25s}
.hw-cat:hover{background:#fff}
.hw-cat__ic{color:var(--water);display:block}
.hw-cat:hover .hw-cat__ic{color:var(--brass)}
.hw-cat__spec{color:var(--brass);letter-spacing:.05em}
.hw-cat p:not(.hw-cat__spec){color:var(--muted);font-size:.95rem}
.hw-cat .hw-link{margin-top:auto;padding-top:12px;align-self:flex-start}
@media (max-width:900px){.hw-cats{grid-template-columns:repeat(2,1fr)}}
@media (max-width:600px){.hw-cats{grid-template-columns:1fr}}

/* sample board */
.hw-sec--board{background:var(--porcelain);border-top:1px solid var(--line);border-bottom:1px solid var(--line)}
.hw-plate{display:grid;gap:2px;background:var(--grout);width:100%;aspect-ratio:1;padding:2px}
.hw-plate__t{display:block;background-size:cover}
.hw-plate--big{gap:5px;padding:5px;aspect-ratio:4/3}
.hw-board{display:grid;gap:26px}
.hw-board__strip{display:grid;grid-template-columns:repeat(8,1fr);gap:10px}
.hw-chip{display:flex;flex-direction:column;gap:8px;padding:7px;background:#fff;border:1.5px solid transparent;transition:border-color .2s,transform .2s}
.hw-chip:hover{transform:translateY(-3px)}
.hw-chip.is-on{border-color:var(--brass)}
.hw-chip .mono{color:var(--muted);font-size:9.5px}
.hw-chip.is-on .mono{color:var(--ink)}
.hw-board__view{display:grid;grid-template-columns:1.05fr .95fr;gap:0;background:#fff;border:1px solid var(--line)}
.hw-board__plate{padding:26px;animation:hwPop .45s ease both}
.hw-board__meta{padding:36px 34px;border-left:1px solid var(--line);display:flex;flex-direction:column}
.hw-board__meta dl{margin-top:22px;display:grid;gap:1px;background:var(--line);border-top:1px solid var(--line);border-bottom:1px solid var(--line)}
.hw-board__meta dl > div{background:#fff;display:flex;gap:16px;padding:11px 0}
.hw-board__meta dt{color:var(--muted);flex:0 0 84px;padding-top:3px}
.hw-board__meta dd{margin:0;font-size:.95rem;font-weight:500}
.hw-board__note{color:var(--water);font-size:.95rem;margin-top:20px;padding-left:14px;border-left:2px solid var(--water)}
.hw-board__meta .hw-btn{margin-top:auto;align-self:flex-start;margin-top:26px}
@media (max-width:900px){
  .hw-board__strip{grid-template-columns:repeat(4,1fr)}
  .hw-board__view{grid-template-columns:1fr}
  .hw-board__meta{border-left:0;border-top:1px solid var(--line);padding:28px 24px}
}

/* filters + catalogue */
.hw-filters{display:flex;flex-wrap:wrap;align-items:center;gap:22px;padding-bottom:22px;border-bottom:1px solid var(--line);margin-bottom:30px}
.hw-filter{display:flex;align-items:center;gap:8px;flex-wrap:wrap}
.hw-filter > .mono{color:var(--muted);margin-right:4px}
.hw-pill{padding:7px 15px;font-size:.87rem;font-weight:500;border:1.5px solid var(--line);transition:all .18s}
.hw-pill:hover{border-color:var(--ink)}
.hw-pill.is-on{background:var(--ink);color:var(--porcelain);border-color:var(--ink)}
.hw-count{color:var(--muted);margin-left:auto}
.hw-empty{color:var(--muted);padding:44px 0;max-width:50ch}
.hw-grid{display:grid;grid-template-columns:repeat(4,1fr);gap:1px;background:var(--line);border:1px solid var(--line)}
.hw-card{background:var(--paper);padding:26px 22px 20px;display:flex;flex-direction:column;gap:11px;transition:background .22s}
.hw-card:hover{background:#fff}
.hw-card__ic{color:var(--ink);opacity:.85}
.hw-card:hover .hw-card__ic{color:var(--water)}
.hw-card .mono{color:var(--muted);text-transform:none;letter-spacing:.02em;font-size:11.5px;line-height:1.6}
.hw-card footer{margin-top:auto;padding-top:16px;display:flex;align-items:center;justify-content:space-between;gap:10px;flex-wrap:wrap}
.hw-tag{font-family:'DM Mono',monospace;font-size:9.5px;letter-spacing:.07em;text-transform:uppercase;padding:4px 8px;background:rgba(18,98,109,.1);color:var(--water)}
.hw-tag--c{background:rgba(192,138,62,.16);color:#8A5F1F}
@media (max-width:1000px){.hw-grid{grid-template-columns:repeat(2,1fr)}}
@media (max-width:560px){.hw-grid{grid-template-columns:1fr}.hw-count{margin-left:0}}

/* contractors */
.hw-sec--dark{background:var(--ink);color:var(--porcelain)}
.hw-sec--dark .hw-lede{color:rgba(238,241,239,.68)}
.hw-trade{display:grid;grid-template-columns:.85fr 1.15fr;gap:56px;align-items:start}
.hw-steps{display:grid;gap:1px;background:rgba(238,241,239,.14);border-top:1px solid rgba(238,241,239,.14);border-bottom:1px solid rgba(238,241,239,.14)}
.hw-steps li{background:var(--ink);padding:24px 4px 24px 0;display:grid;grid-template-columns:64px 1fr;gap:16px;align-items:start}
.hw-steps span{color:var(--brass);padding-top:5px;font-size:12px}
.hw-steps p{color:rgba(238,241,239,.66);font-size:.94rem;margin-top:7px}
@media (max-width:900px){.hw-trade{grid-template-columns:1fr;gap:36px}}

/* why + quotes */
.hw-why{display:grid;grid-template-columns:repeat(4,1fr);gap:1px;background:var(--line);border-top:1px solid var(--line);border-bottom:1px solid var(--line)}
.hw-why article{background:var(--paper);padding:30px 24px;display:flex;flex-direction:column;gap:11px}
.hw-why__ic{color:var(--brass)}
.hw-why p{color:var(--muted);font-size:.93rem}
.hw-quotes{display:grid;grid-template-columns:repeat(3,1fr);gap:26px;margin-top:58px}
.hw-quotes figure{margin:0;padding:28px 26px;background:var(--porcelain);border-left:3px solid var(--water)}
.hw-quotes blockquote{margin:0;font-size:1rem;line-height:1.6}
.hw-quotes figcaption{margin-top:18px;display:flex;flex-direction:column;gap:3px}
.hw-quotes figcaption .mono{color:var(--muted)}
@media (max-width:1000px){.hw-why{grid-template-columns:repeat(2,1fr)}.hw-quotes{grid-template-columns:1fr}}
@media (max-width:560px){.hw-why{grid-template-columns:1fr}}

/* contact */
.hw-sec--contact{background:var(--porcelain);border-top:1px solid var(--line)}
.hw-contact{display:grid;grid-template-columns:1fr 1fr;gap:56px;align-items:start;scroll-margin-top:88px}
.hw-info{margin:28px 0;display:grid;gap:1px;background:var(--line);border-top:1px solid var(--line);border-bottom:1px solid var(--line)}
.hw-info li{background:var(--porcelain);display:grid;grid-template-columns:96px 1fr;gap:16px;padding:14px 0}
.hw-info span{color:var(--muted);padding-top:4px}
.hw-info a:hover{color:var(--water)}
.hw-form{background:#fff;padding:34px 32px;border:1px solid var(--line)}
.hw-form__sub{color:var(--muted);font-size:.93rem;margin-top:8px;margin-bottom:22px}
.hw-form label{display:block;margin-bottom:16px}
.hw-form label > span{display:block;color:var(--muted);margin-bottom:7px}
.hw-form input,.hw-form select,.hw-form textarea{width:100%;font:inherit;font-size:.95rem;padding:12px 14px;border:1.5px solid var(--line);background:var(--paper);color:var(--ink);border-radius:0}
.hw-form input:focus,.hw-form select:focus,.hw-form textarea:focus{outline:none;border-color:var(--brass);background:#fff}
.hw-form textarea{resize:vertical}
.hw-err{color:#A3331F;font-size:.88rem;margin-bottom:14px}
.hw-done{display:flex;flex-direction:column;gap:16px;align-items:flex-start}
.hw-done .mono{color:var(--water)}
.hw-done pre{width:100%;white-space:pre-wrap;font-family:'DM Mono',monospace;font-size:.82rem;line-height:1.7;background:var(--porcelain);padding:18px;margin:0;border-left:3px solid var(--brass);color:var(--ink)}
@media (max-width:900px){.hw-contact{grid-template-columns:1fr;gap:40px}}

/* footer */
.hw-foot{background:var(--ink);color:rgba(238,241,239,.66);padding:64px 0 0}
.hw-foot__in{display:grid;grid-template-columns:1.6fr 1fr 1fr 1fr;gap:36px}
.hw-foot__name{font-family:'Bricolage Grotesque',sans-serif;font-weight:800;color:var(--porcelain);font-size:1.05rem;letter-spacing:-.02em}
.hw-foot__addr{margin-top:8px;font-size:.9rem;max-width:30ch}
.hw-foot > .hw-wrap > div > .mono{color:var(--brass);display:block;margin-bottom:16px}
.hw-foot ul{display:grid;gap:10px}
.hw-foot li{font-size:.9rem}
.hw-foot li button:hover,.hw-foot li a:hover{color:var(--brass-lt)}
.hw-foot__bar{display:flex;justify-content:space-between;gap:14px;flex-wrap:wrap;margin-top:52px;padding-top:22px;padding-bottom:24px;border-top:1px solid rgba(238,241,239,.12);color:rgba(238,241,239,.45)}
@media (max-width:820px){.hw-foot__in{grid-template-columns:1fr 1fr}}
@media (max-width:520px){.hw-foot__in{grid-template-columns:1fr}}

/* floating + mobile bar */
.hw-float{position:fixed;right:20px;bottom:24px;z-index:70;width:54px;height:54px;display:grid;place-items:center;background:var(--water);color:#fff;box-shadow:0 12px 28px -10px rgba(0,0,0,.55);transition:transform .2s,background .2s}
.hw-float:hover{transform:translateY(-3px);background:#0E7683}
.hw-mobilebar{display:none;position:fixed;left:0;right:0;bottom:0;z-index:65;background:var(--ink);border-top:1px solid rgba(238,241,239,.14)}
.hw-mobilebar a,.hw-mobilebar button{flex:1;padding:15px 8px;text-align:center;font-weight:600;font-size:.9rem;color:var(--porcelain)}
.hw-mobilebar button{background:var(--brass);color:#171008}
@media (max-width:700px){
  .hw-mobilebar{display:flex}
  .hw-float{bottom:74px;width:48px;height:48px}
  .hw-foot__bar{padding-bottom:76px}
  .hw-sec{padding:64px 0}
  .hw-hero{padding:64px 0 60px}
}
`;