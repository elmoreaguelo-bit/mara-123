const categories = [
  { label: "CASUAL", img: "https://images.pexels.com/photos/7297501/pexels-photo-7297501.jpeg?auto=compress&cs=tinysrgb&h=650&w=940" },
  { label: "ROCKER", img: "https://images.pexels.com/photos/10190369/pexels-photo-10190369.jpeg?auto=compress&cs=tinysrgb&h=650&w=940" },
  { label: "SUMMER", img: "https://images.pexels.com/photos/9167942/pexels-photo-9167942.jpeg?auto=compress&cs=tinysrgb&h=650&w=940" },
  { label: "COTTAGCORE", img: "https://images.pexels.com/photos/4589431/pexels-photo-4589431.jpeg?auto=compress&cs=tinysrgb&h=650&w=940" },
  { label: "TECHWEAR", img: "https://images.pexels.com/photos/8108387/pexels-photo-8108387.jpeg?auto=compress&cs=tinysrgb&h=650&w=940" },
];

export function BoldColors() {
  return (
    <section className="bold-section">
      <div className="bold-header">
        <div className="bold-header-left">
          <h2 className="bold-title">
            Life is too short to<br />Wear boring clothes!
          </h2>
          <p className="bold-desc">
            Life is too short for boring fits. Rock bold colors, fun prints, and
            unique styles. Make every day a runway, your wardrobe, your rules!
          </p>
        </div>
        <a href="#" className="explore-link bold-explore">Explore The Collection &rsaquo;</a>
      </div>
      <div className="bold-grid">
        {categories.map((c) => (
          <div key={c.label} className="bold-card">
            <img src={c.img} alt={c.label} className="bold-img" />
            <p className="bold-label">{c.label}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
