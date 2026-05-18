import { FoodImage } from "../components/visuals/FoodImage";
import { Rich } from "../components/Rich";
import { LANDING, SITE } from "../data/content";
import { Link } from "../router";

const SIDES = [
  { key: "left" as const, data: LANDING.sides.bar, badgeClass: "door-badge", titleClass: "door-title bar", indexClass: "door-index", enterClass: "door-enter" },
  { key: "right" as const, data: LANDING.sides.grill, badgeClass: "door-badge grill", titleClass: "door-title grill", indexClass: "door-index grill", enterClass: "door-enter grill" },
];

export function SplitLanding() {
  return (
    <main className="door" aria-label="Choose where to go">
      {SIDES.map(({ key, data, badgeClass, titleClass, indexClass, enterClass }) => (
        <Link key={key} to={data.to} className={`door-half ${key}`} aria-label={data.ariaLabel}>
          <span className="door-photo" aria-hidden="true">
            <FoodImage seed={data.photoSeed} w={1200} h={1700} alt="" />
          </span>
          <span className="door-ambient" aria-hidden="true" />
          <span className="door-head">
            <img src={SITE.assets.logo} alt={SITE.name} className="door-logo" />
            <span className={indexClass}>{data.index}</span>
          </span>
          <span className="door-content">
            <span className={badgeClass}>{data.badge}</span>
            <span className={titleClass}>
              <Rich text={data.title} />
            </span>
            <span className="door-sub">{data.sub}</span>
            <span className={enterClass}>{data.enter}</span>
          </span>
          <span className="door-foot">
            <span>{data.foot[0]}</span>
            <span>{data.foot[1]}</span>
          </span>
        </Link>
      ))}

      <span className="door-caption" aria-hidden="true">
        {LANDING.caption}
      </span>
    </main>
  );
}
