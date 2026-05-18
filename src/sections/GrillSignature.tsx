import { FoodImage } from "../components/visuals/FoodImage";
import { Rich } from "../components/Rich";
import { GRILL_SIGNATURE, GRILL_SIGNATURE_HEADER } from "../data/content";

export function GrillSignature() {
  return (
    <section className="grill-sig" id="signature">
      <div className="grill-sig-head">
        <div>
          <div className="eyebrow" style={{ color: "var(--terra)" }}>
            {GRILL_SIGNATURE_HEADER.eyebrow}
          </div>
          <h3>
            <Rich text={GRILL_SIGNATURE_HEADER.title} />
          </h3>
        </div>
        <p className="grill-sig-note">{GRILL_SIGNATURE_HEADER.note}</p>
      </div>
      <div className="grill-sig-grid">
        {GRILL_SIGNATURE.map((d) => (
          <article className="grill-sig-card" key={d.seed}>
            <div className="grill-sig-photo">
              <FoodImage seed={d.seed} w={760} h={900} alt={d.name} />
              <span className="grill-sig-price">${d.price}</span>
            </div>
            <h4>{d.name}</h4>
            <p>{d.desc}</p>
          </article>
        ))}
      </div>
    </section>
  );
}
