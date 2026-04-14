const styles = [
  { label: "CASUAL", img: "https://images.pexels.com/photos/7297501/pexels-photo-7297501.jpeg?auto=compress&cs=tinysrgb&h=650&w=940" },
  { label: "MINIMALIST", img: "https://images.pexels.com/photos/12911886/pexels-photo-12911886.jpeg?auto=compress&cs=tinysrgb&h=650&w=940" },
  { label: "RETRO", img: "https://images.pexels.com/photos/13683556/pexels-photo-13683556.jpeg?auto=compress&cs=tinysrgb&h=650&w=940" },
  { label: "BOHEMIAN", img: "https://images.pexels.com/photos/34104386/pexels-photo-34104386.jpeg?auto=compress&cs=tinysrgb&h=650&w=940" },
  { label: "SPORTY", img: "https://images.pexels.com/photos/5741056/pexels-photo-5741056.jpeg?auto=compress&cs=tinysrgb&h=650&w=940" },
];

export function DesignStyles() {
  return (
    <section className="design-section">
      <div className="design-header">
        <span className="design-label">DESIGN</span>
        <a href="#" className="explore-link">Explore The Collection &rsaquo;</a>
      </div>
      <div className="style-grid">
        {styles.map((s) => (
          <div key={s.label} className="style-card">
            <img src={s.img} alt={s.label} className="style-img" />
            <p className="style-label">{s.label}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
