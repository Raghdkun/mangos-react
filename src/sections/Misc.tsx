import { useEffect, useRef, useState } from "react";
import { useScrollProgress } from "../hooks/useScrollProgress";
import { TileImage } from "../components/visuals/TileImage";
import { REVIEWS_DATA } from "../data/menu";
import type { GalleryTile } from "../types";

const ROW1: GalleryTile[] = [
  { kind: "nightlife", label: "LED Hookahs", tag: "Bar" },
  { kind: "patio", label: "The Heated Patio", tag: "Bar" },
  { kind: "mezze", label: "Mezze for Two", tag: "Grill" },
  { kind: "bottles", label: "The Top Shelf", tag: "Bar" },
  { kind: "spices", label: "Toasted Daily", tag: "Grill" },
  { kind: "food", label: "Wing Night", tag: "Bar" },
  { kind: "grill", label: "On The Mangal", tag: "Grill" },
];

const ROW2: GalleryTile[] = [
  { kind: "cocktail", label: "Mango Martini", tag: "Bar" },
  { kind: "pita", label: "Baked Daily", tag: "Grill" },
  { kind: "interior", label: "After Hours", tag: "Bar" },
  { kind: "mezze", label: "Hummus Beiruti", tag: "Grill" },
  { kind: "nightlife", label: "Sahara Gold", tag: "Bar" },
  { kind: "grill", label: "Lamb Chops", tag: "Grill" },
  { kind: "food", label: "Loaded Tots", tag: "Bar" },
];

export function Gallery() {
  const ref = useRef<HTMLElement>(null);
  const t = useScrollProgress(ref, "enter");

  return (
    <section className="gallery" ref={ref}>
      <div className="gallery-head">
        <h3>
          Around the <em>rooms</em>
        </h3>
        <div className="eyebrow" style={{ color: "var(--gold)" }}>
          @mangos.614
        </div>
      </div>
      <div className="gallery-marquee" style={{ transform: `translate3d(${-t * 600}px, 0, 0)` }}>
        {[...ROW1, ...ROW1].map((tile, i) => (
          <TileImage key={i} {...tile} />
        ))}
      </div>
      <div className="gallery-marquee row-2" style={{ transform: `translate3d(${-1200 + t * 600}px, 0, 0)` }}>
        {[...ROW2, ...ROW2].map((tile, i) => (
          <div key={i} className="gallery-tile tall">
            <TileImage {...tile} />
          </div>
        ))}
      </div>
    </section>
  );
}

export function Reviews() {
  const [active, setActive] = useState(0);
  useEffect(() => {
    const id = setInterval(() => setActive((a) => (a + 1) % REVIEWS_DATA.length), 5500);
    return () => clearInterval(id);
  }, []);

  return (
    <section className="reviews">
      <div className="reviews-rail">
        <div className="quote-mark">“</div>
        <div className="review-stack">
          {REVIEWS_DATA.map((r, i) => (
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
          {REVIEWS_DATA.map((_, i) => (
            <span
              key={i}
              className={i === active ? "is-active" : ""}
              onClick={() => setActive(i)}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

export function Events() {
  return (
    <section className="events" id="events">
      <div className="events-grid">
        <div>
          <div className="eyebrow" style={{ color: "var(--gold)" }}>
            Private Events
          </div>
          <h3 style={{ marginTop: 24 }}>
            Birthday <em>nights.</em>
            <br />
            Engagement <em>dinners.</em>
            <br />
            Watch <em>parties.</em>
          </h3>
          <div className="events-pitch">
            <p>
              Reserve the back room at the bar, the family hall at the grill, or both. We close down for parties up to
              80 — full bar, full kitchen, full attention.
            </p>
            <a href="#visit" className="events-cta">
              Book your night →
            </a>
          </div>
        </div>
        <div className="events-features">
          <div className="event-feat">
            <h5>Back Room · Bar</h5>
            <p>Private LED hookah service, dedicated bartender, projector for the game, capacity 30.</p>
          </div>
          <div className="event-feat">
            <h5>Family Hall · Grill</h5>
            <p>Long-table dining, custom mezze spread, kafta service, capacity 40.</p>
          </div>
          <div className="event-feat">
            <h5>Both Rooms · One Night</h5>
            <p>Eat at the grill, party at the bar — coordinated, one bill, one host.</p>
          </div>
        </div>
      </div>
    </section>
  );
}

export function Order() {
  return (
    <section className="order">
      <h3>
        Order <em>in</em>
      </h3>
      <div className="sub">From either kitchen — delivery and pickup, every night.</div>
      <div className="order-grid">
        <a
          className="order-card"
          href="https://www.ubereats.com/columbus/food-delivery/mangos-cafe/CcAGJ9v7TrC2UjaMYdVgZA"
          target="_blank"
          rel="noopener noreferrer"
        >
          <div className="logo">Uber Eats</div>
          <div className="lbl">Order →</div>
        </a>
        <a
          className="order-card"
          href="https://www.doordash.com/store/mangos-cafe-columbus-717533/en-US"
          target="_blank"
          rel="noopener noreferrer"
        >
          <div className="logo">DoorDash</div>
          <div className="lbl">Order →</div>
        </a>
        <a
          className="order-card"
          href="https://www.grubhub.com/restaurant/mangos-cafe-21-smith-pl-columbus/1410734"
          target="_blank"
          rel="noopener noreferrer"
        >
          <div className="logo">Grubhub</div>
          <div className="lbl">Order →</div>
        </a>
        <a
          className="order-card"
          href="https://postmates.com/merchant/mangos-cafe-columbus"
          target="_blank"
          rel="noopener noreferrer"
        >
          <div className="logo">Postmates</div>
          <div className="lbl">Order →</div>
        </a>
      </div>
    </section>
  );
}

export function Locations() {
  return (
    <section className="locations" id="visit">
      <div className="locations-grid">
        <div className="loc-card bar">
          <div>
            <div className="badge">Sports Bar · Hookah · Kitchen</div>
            <h4>
              21 SMITH
              <br />
              PLACE
            </h4>
            <div className="addr">
              Short North Arts District
              <br />
              Columbus, OH 43201
            </div>
          </div>
          <div className="hours">
            <div>
              <span className="day">Sun</span> · 12 PM – 12:30 AM
            </div>
            <div>
              <span className="day">Mon–Thu</span> · 4 PM – 12:30 AM
            </div>
            <div>
              <span className="day">Fri</span> · 4 PM – 1 AM
            </div>
            <div>
              <span className="day">Sat</span> · 12 PM – 1 AM
            </div>
          </div>
          <div className="actions">
            <a className="primary" href="tel:+16144293694">
              (614) 429‑3694
            </a>
            <a href="https://maps.google.com/?q=21+Smith+Pl+Columbus+OH" target="_blank" rel="noopener noreferrer">
              Directions
            </a>
          </div>
        </div>
        <div className="loc-card grill">
          <div>
            <div className="badge">Mediterranean Grill · Halal</div>
            <h4>
              Mangos
              <br />
              Mediterranean Grill
            </h4>
            <div className="addr">
              One block from the bar
              <br />
              Short North · Columbus, OH
            </div>
          </div>
          <div className="hours">
            <div>
              <span className="day">Tue–Thu</span> · 11 AM – 10 PM
            </div>
            <div>
              <span className="day">Fri</span> · 11 AM – 11 PM
            </div>
            <div>
              <span className="day">Sat</span> · 12 PM – 11 PM
            </div>
            <div>
              <span className="day">Sun</span> · 12 PM – 9 PM
            </div>
          </div>
          <div className="actions">
            <a className="primary" href="tel:+16144293694">
              Call the grill
            </a>
            <a
              href="https://www.facebook.com/MangosMediterraneanGrill/"
              target="_blank"
              rel="noopener noreferrer"
            >
              Facebook
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

export function Footer() {
  return (
    <footer className="footer">
      <div className="footer-stamp">MANGOS</div>
      <div className="footer-grid">
        <div>
          <div className="signoff">
            Come <em>mango</em> with us.
          </div>
          <p style={{ fontSize: 14, lineHeight: 1.7, maxWidth: 360 }}>
            Two rooms, one block apart, one family. The bar that turns the patio on year-round. The grill that sets the
            long table. Both open. Both yours.
          </p>
          <div className="socials">
            <a href="https://www.instagram.com/mangos.614" target="_blank" rel="noopener noreferrer" aria-label="Instagram">
              IG
            </a>
            <a href="https://www.facebook.com/MangosOhio" target="_blank" rel="noopener noreferrer" aria-label="Facebook">
              FB
            </a>
            <a href="https://www.tiktok.com/@mangos614" target="_blank" rel="noopener noreferrer" aria-label="TikTok">
              TT
            </a>
            <a
              href="https://www.facebook.com/MangosMediterraneanGrill/"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Grill FB"
            >
              G·FB
            </a>
          </div>
        </div>
        <div>
          <h5>Visit</h5>
          <ul>
            <li>
              <a href="#bar">The Sports Bar</a>
            </li>
            <li>
              <a href="#grill">The Grill</a>
            </li>
            <li>
              <a href="#events">Private Events</a>
            </li>
            <li>
              <a href="#visit">Hours & Map</a>
            </li>
          </ul>
        </div>
        <div>
          <h5>Order</h5>
          <ul>
            <li>
              <a
                href="https://www.ubereats.com/columbus/food-delivery/mangos-cafe/CcAGJ9v7TrC2UjaMYdVgZA"
                target="_blank"
                rel="noopener noreferrer"
              >
                Uber Eats
              </a>
            </li>
            <li>
              <a
                href="https://www.doordash.com/store/mangos-cafe-columbus-717533/en-US"
                target="_blank"
                rel="noopener noreferrer"
              >
                DoorDash
              </a>
            </li>
            <li>
              <a
                href="https://www.grubhub.com/restaurant/mangos-cafe-21-smith-pl-columbus/1410734"
                target="_blank"
                rel="noopener noreferrer"
              >
                Grubhub
              </a>
            </li>
            <li>
              <a
                href="https://postmates.com/merchant/mangos-cafe-columbus"
                target="_blank"
                rel="noopener noreferrer"
              >
                Postmates
              </a>
            </li>
          </ul>
        </div>
        <div>
          <h5>Contact</h5>
          <ul>
            <li>(614) 429‑3694</li>
            <li>mangoscafecbus@gmail.com</li>
            <li>21 Smith Pl, Columbus OH</li>
            <li>
              <a href="http://mangosbh.mkiosk.info/?1527" target="_blank" rel="noopener noreferrer">
                Loyalty Program
              </a>
            </li>
          </ul>
        </div>
      </div>
      <div className="copy">
        <div>© 2026 Mangos Cafe · Columbus, OH</div>
        {/* <div>Designed with mango juice</div> */}
      </div>
    </footer>
  );
}
