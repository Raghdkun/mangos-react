import { FoodImage } from "../components/visuals/FoodImage";
import { MENUS, MENU_INTRO } from "../data/content";
import { Link } from "../router";
import type { MenuVariant } from "../types";

export function Menu({ variant }: { variant: MenuVariant }) {
  const intro = MENU_INTRO[variant];
  const categories = MENUS[variant];
  const grill = variant === "grill";

  return (
    <section
      className={`menu-section ${grill ? "grill-menu" : "bar-menu"}`}
      id={grill ? "grill-menu" : "menu"}
    >
      <div className="menu-head">
        <div className="eyebrow" style={{ color: grill ? "var(--terra)" : "var(--gold)" }}>
          {intro.eyebrow}
        </div>
        <h3 className="menu-head-title">{intro.title}</h3>
        <p className="menu-head-note">{intro.note}</p>
      </div>

      <div className={grill ? "grill-menu-grid" : "bar-menu-grid"}>
        {categories.map((cat) => (
          <div key={cat.id} className={`${grill ? "grill-menu-block" : "menu-block"} reveal`}>
            <h4>
              {cat.title} <small>{cat.note}</small>
            </h4>
            {cat.items.map((it) => (
              <Link
                key={it.id}
                className={`${grill ? "grill-item" : "menu-item"} menu-link`}
                to={`/${variant}/menu/${it.id}`}
                aria-label={`${it.name} — ${it.price} dollars. View details.`}
              >
                <span className="menu-thumb" aria-hidden="true">
                  <FoodImage seed={it.image} w={240} h={180} alt="" />
                </span>
                <span className="menu-item-main">
                  <span className="name">{it.name}</span>
                  <span className="desc">{it.desc}</span>
                </span>
                <span className="price">${it.price}</span>
              </Link>
            ))}
          </div>
        ))}
      </div>
    </section>
  );
}
