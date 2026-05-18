import { BRIDGE } from "../data/content";
import { Rich } from "../components/Rich";
import { Link } from "../router";

export function Bridge({ to }: { to: "bar" | "grill" }) {
  const c = BRIDGE[to];

  return (
    <section className={`bridge bridge-${to}`}>
      <div className="bridge-inner">
        <div className="bridge-text">
          <div className="small">{c.small}</div>
          <h3>
            <Rich text={c.title} />
          </h3>
          <p>{c.sub}</p>
        </div>
        <div className="bridge-actions">
          <Link to={c.to} className="bridge-cta">
            {c.cta}
          </Link>
          <Link to="/" className="bridge-back">
            {c.back}
          </Link>
        </div>
      </div>
    </section>
  );
}
