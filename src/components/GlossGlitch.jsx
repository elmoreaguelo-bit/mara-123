const features = [
  {
    icon: "✦",
    title: "Elevate Your Aesthetic",
    desc: "Experience the intersection of digital art and high-shine glass with our exclusive runway collection.",
    cta1: "Explore",
    cta2: "Gallery",
  },
  {
    icon: "—",
    title: "Define the New Standard",
    desc: "Push the boundaries of style with pieces designed to break the limitations.",
    cta1: "Enter Archive",
    cta2: null,
  },
  {
    icon: "↗",
    title: "Own the Future Today",
    desc: "Transform your wardrobe with our future-edition statement drops.",
    cta1: "Join VIP",
    cta2: null,
  },
];

export function GlossGlitch() {
  return (
    <section className="gloss-section">
      <div className="gloss-header">
        <h2 className="gloss-title">GLOSS &amp; GLITCH ✦</h2>
        <p className="gloss-sub">Beyond The Feel. Beyond The Frame.</p>
      </div>
      <div className="gloss-cards">
        {features.map((f) => (
          <div key={f.title} className="gloss-card">
            <span className="gloss-icon">{f.icon}</span>
            <h3 className="gloss-card-title">{f.title}</h3>
            <p className="gloss-card-desc">{f.desc}</p>
            <div className="gloss-card-actions">
              <a href="#" className="btn-outline-sm">{f.cta1}</a>
              {f.cta2 && <a href="#" className="btn-outline-sm">{f.cta2}</a>}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
