import { PageNav } from "../components/PageNav";
import { Footer } from "../sections/Misc";
import { FoodImage } from "../components/visuals/FoodImage";
import { findMenuItem, MENU_ITEM, TEL } from "../data/content";
import { Link } from "../router";
import type { MenuVariant } from "../types";

export function MenuItemPage({ variant, itemId }: { variant: MenuVariant; itemId: string }) {
  const found = findMenuItem(variant, itemId);
  const backTo = variant === "bar" ? "/bar" : "/grill";
  const grill = variant === "grill";

  if (!found) {
    return (
      <>
        <PageNav variant={variant} />
        <main className={`item-page${grill ? " light" : ""}`}>
          <div className="item-missing">
            <div className="item-eyebrow">{MENU_ITEM.missing.eyebrow}</div>
            <h1 className="item-name">{MENU_ITEM.missing.title}</h1>
            <p className="item-bio">{MENU_ITEM.missing.bio}</p>
            <div className="item-cta">
              <Link className={`btn-primary${grill ? " grill" : ""}`} to={backTo}>
                {MENU_ITEM.missing.cta}
              </Link>
            </div>
          </div>
        </main>
        <Footer variant={variant} />
      </>
    );
  }

  const { item, category } = found;

  return (
    <>
      <PageNav variant={variant} />
      <main className={`item-page${grill ? " light" : ""}`}>
        <div className="item-inner">
          <figure className="item-photo">
            <FoodImage seed={item.image} w={1100} h={1300} alt={item.name} eager />
          </figure>
          <div className="item-info">
            <div className="item-eyebrow">{category.title}</div>
            <h1 className="item-name">{item.name}</h1>
            <div className="item-price">${item.price}</div>
            <p className="item-bio">{item.bio}</p>
            <p className="item-desc">{item.desc}</p>
            <div className="item-cta">
              <a className={`btn-primary${grill ? " grill" : ""}`} href={TEL}>
                {grill ? MENU_ITEM.callToOrder : MENU_ITEM.reserve}
              </a>
              <Link className={`btn-ghost${grill ? " grill" : ""}`} to={backTo}>
                {MENU_ITEM.back}
              </Link>
            </div>
          </div>
        </div>
      </main>
      <Footer variant={variant} />
    </>
  );
}
