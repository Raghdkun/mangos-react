import { useEffect, useRef, useState } from "react";
import { useScrollProgress } from "../hooks/useScrollProgress";
import { TileImage } from "../components/visuals/TileImage";
import { Mango3D } from "../components/visuals/Mango3D";
import { FoodImage } from "../components/visuals/FoodImage";
import { Rich } from "../components/Rich";
import {
  EVENTS,
  FOOTER,
  GALLERY,
  GALLERY_TILES,
  GRILL_PHOTOS,
  ORDER,
  REVIEWS,
  SITE,
  TEL,
  VISIT,
} from "../data/content";
import { Link } from "../router";

type Variant = "bar" | "grill";

export function Gallery({ variant }: { variant: Variant }) {
  const ref = useRef<HTMLElement>(null);
  const t = useScrollProgress(ref, "enter");

  if (variant === "grill") {
    const loop = [...GRILL_PHOTOS, ...GRILL_PHOTOS, ...GRILL_PHOTOS];
    return (
      <section className="gallery gallery-photo" ref={ref} id="gallery">
        <div className="gallery-head">
          <h3>
            <Rich text={GALLERY.grill.title} />
          </h3>
          <div className="eyebrow" style={{ color: "var(--terra)" }}>
            {GALLERY.grill.handle}
          </div>
        </div>
        <div className="gallery-marquee" style={{ transform: `translate3d(${-t * 600}px, 0, 0)` }}>
          {loop.map((p, i) => (
            <figure className="photo-tile" key={i}>
              <FoodImage seed={p.seed} w={760} h={560} alt={p.label} />
              <figcaption>{p.label}</figcaption>
            </figure>
          ))}
        </div>
      </section>
    );
  }

  const mid = Math.ceil(GALLERY_TILES.length / 2);
  const rowA = GALLERY_TILES.slice(0, mid);
  const rowB = GALLERY_TILES.slice(mid);

  return (
    <section className="gallery" ref={ref} id="gallery">
      <div className="gallery-head">
        <h3>
          <Rich text={GALLERY.bar.title} />
        </h3>
        <div className="eyebrow" style={{ color: "var(--gold)" }}>
          {GALLERY.bar.handle}
        </div>
      </div>
      <div className="gallery-marquee" style={{ transform: `translate3d(${-t * 600}px, 0, 0)` }}>
        {[...rowA, ...rowA, ...rowA].map((tile, i) => (
          <TileImage key={i} {...tile} />
        ))}
      </div>
      <div
        className="gallery-marquee row-2"
        style={{ transform: `translate3d(${-1200 + t * 600}px, 0, 0)` }}
      >
        {[...rowB, ...rowB, ...rowB].map((tile, i) => (
          <div key={i} className="gallery-tile tall">
            <TileImage {...tile} />
          </div>
        ))}
      </div>
    </section>
  );
}

export function Reviews({ variant }: { variant: Variant }) {
  const list = REVIEWS.filter((r) => r.room === variant || r.room === "both");
  const [active, setActive] = useState(0);

  useEffect(() => {
    const id = setInterval(() => setActive((a) => (a + 1) % list.length), 5500);
    return () => clearInterval(id);
  }, [list.length]);

  return (
    <section className="reviews">
      <div className="reviews-rail">
        <div className="quote-mark">“</div>
        <div className="review-stack">
          {list.map((r, i) => (
            <div key={i} className={`review-frame ${i === active ? "is-active" : ""}`}>
              <blockquote>{r.quote}</blockquote>
              <div className="who">
                <div className="av">{r.initial}</div>
                <div>
                  <div className="name">{r.who}</div>
                  <div className="meta">{r.meta}</div>
                </div>
              </div>
            </div>
          ))}
        </div>
        <div className="review-dots">
          {list.map((_, i) => (
            <span key={i} className={i === active ? "is-active" : ""} onClick={() => setActive(i)} />
          ))}
        </div>
      </div>
    </section>
  );
}

export function Events({ variant }: { variant: Variant }) {
  const e = EVENTS[variant];

  return (
    <section className="events" id="events">
      <div className="events-grid">
        <div>
          <div className="eyebrow" style={{ color: "var(--gold)" }}>
            {e.eyebrow}
          </div>
          <h3 style={{ marginTop: 24 }}>
            <Rich text={e.title} />
          </h3>
          <div className="events-pitch">
            <p>{e.pitch}</p>
            <a href="#visit" className="events-cta">
              {e.cta}
            </a>
          </div>
        </div>
        <div className="events-features">
          {e.features.map((f) => (
            <div key={f.h} className="event-feat">
              <h5>{f.h}</h5>
              <p>{f.p}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export function Order() {
  return (
    <section className="order" id="order">
      <div className="order-shell">
        <div className="order-lead">
          <div className="eyebrow" style={{ color: "var(--gold)" }}>
            {ORDER.eyebrow}
          </div>
          <h3>
            <Rich text={ORDER.title} />
          </h3>
          <p>{ORDER.p}</p>
          <div className="order-hours">
            {ORDER.hours.map((h) => (
              <div key={h.day}>
                <span>{h.day}</span>
                {h.time}
              </div>
            ))}
          </div>
          <a className="btn-primary" href={TEL}>
            {ORDER.callLabel}
          </a>
        </div>
        <div className="order-grid">
          {SITE.delivery.map((d) => (
            <a
              key={d.name}
              className="order-card"
              href={d.href}
              target="_blank"
              rel="noopener noreferrer"
            >
              <div className="logo">{d.name}</div>
              <div className="lbl">Order →</div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}

export function Visit({ variant }: { variant: Variant }) {
  const p = VISIT[variant];
  const today = new Date().getDay();
  const todayRow = p.hours.find((h) => h.idx.includes(today));
  const open = !!todayRow && todayRow.time !== "Closed";

  return (
    <section className={`visit${variant === "grill" ? " light" : ""}`} id="visit">
      <span className="visit-mark" aria-hidden="true">
        {p.mark}
      </span>
      <div className="visit-inner">
        <div className="visit-lead">
          <div className="visit-eyebrow">{p.eyebrow}</div>
          <h3 className="visit-name">
            {p.name[0]}
            <br />
            {p.name[1]}
          </h3>
          <address className="visit-addr">
            {p.addr[0]}
            <br />
            {p.addr[1]}
          </address>
          <div className={`visit-status${open ? " is-open" : ""}`}>
            <span className="visit-dot" aria-hidden="true" />
            <span>
              {open ? `Open today · ${todayRow?.time}` : "Closed today — see you tomorrow"}
            </span>
          </div>
          <div className="visit-cta">
            <a className={`btn-primary${variant === "grill" ? " grill" : ""}`} href={TEL}>
              {p.callLabel}
            </a>
            <a
              className={`btn-ghost${variant === "grill" ? " grill" : ""}`}
              href={p.secondary.href}
              target="_blank"
              rel="noopener noreferrer"
            >
              {p.secondary.label} →
            </a>
          </div>
        </div>
        <div className="visit-hours">
          <div className="visit-hours-label">The week</div>
          <ul>
            {p.hours.map((r) => (
              <li key={r.days} className={r.idx.includes(today) ? "is-today" : ""}>
                <span className="day">{r.days}</span>
                <span className="time">{r.time}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

export function Footer({ variant }: { variant: Variant }) {
  const cross = FOOTER.cross[variant];

  return (
    <footer className="footer">
      <div className="footer-orb" aria-hidden="true">
        <Mango3D size={460} />
      </div>
      <div className="footer-stamp">{SITE.name.toUpperCase()}</div>
      <div className="footer-grid">
        <div>
          <div className="signoff">
            <Rich text={FOOTER.signoff} />
          </div>
          <p style={{ fontSize: 14, lineHeight: 1.7, maxWidth: 360 }}>{FOOTER.blurb[variant]}</p>
          <div className="socials">
            {SITE.socials.map((s) => (
              <a key={s.label} href={s.href} target="_blank" rel="noopener noreferrer" aria-label={s.name}>
                {s.label}
              </a>
            ))}
          </div>
        </div>
        <div>
          <h5>{FOOTER.exploreTitle}</h5>
          <ul>
            {FOOTER.links[variant].map((l) => (
              <li key={l.href}>
                <a href={l.href}>{l.label}</a>
              </li>
            ))}
            <li>
              <Link to={cross.to}>{cross.label} ↗</Link>
            </li>
            <li>
              <Link to="/">{FOOTER.entrance}</Link>
            </li>
          </ul>
        </div>
        <div>
          <h5>{FOOTER.orderTitle}</h5>
          <ul>
            {SITE.delivery.map((d) => (
              <li key={d.name}>
                <a href={d.href} target="_blank" rel="noopener noreferrer">
                  {d.name}
                </a>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <h5>{FOOTER.contactTitle}</h5>
          <ul>
            <li>
              <a href={TEL}>{SITE.phoneLabel}</a>
            </li>
            <li>
              <a href={`mailto:${SITE.email}`}>{SITE.email}</a>
            </li>
            <li>{SITE.address}</li>
            <li>
              <a href={SITE.loyaltyUrl} target="_blank" rel="noopener noreferrer">
                Loyalty Program
              </a>
            </li>
          </ul>
        </div>
      </div>
      <div className="copy">
        <div>{SITE.copyright}</div>
        <Link to="/" className="copy-switch">
          {FOOTER.changeRoom}
        </Link>
      </div>
    </footer>
  );
}
