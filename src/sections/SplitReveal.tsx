export function SplitReveal() {
  return (
    <section className="split-reveal">
      <div className="split-pin">
        <div className="split-half left">
          <div className="ambient" />
          <div className="brand-tag">21 Smith Pl · Open till 1am</div>
          <div className="split-content">
            <div className="badge">Chapter One</div>
            <h3>
              SPORTS BAR
              <br />
              HOOKAH
              <br />
              KITCHEN
            </h3>
            <p className="sub">21+ · LED hookah · full bar · year-round patio · cigar lounge</p>
            <a href="#bar" className="enter-link">
              Enter the bar →
            </a>
          </div>
        </div>
        <div className="split-half right">
          <div className="ambient" />
          <div className="brand-tag">Mediterranean · Halal</div>
          <div className="split-content">
            <div className="badge" style={{ color: "#c97064" }}>
              Chapter Two
            </div>
            <h3>
              Mediterranean
              <br />
              <em style={{ fontFamily: "var(--ff-script)", color: "var(--gold)" }}>Grill</em>
            </h3>
            <p className="sub">Halal · charcoal-grilled · family-style · open for lunch & dinner</p>
            <a href="#grill" className="enter-link" style={{ color: "#c97064" }}>
              Enter the grill →
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
