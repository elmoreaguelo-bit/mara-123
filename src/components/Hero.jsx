export function Hero({ heroImg }) {
  return (
    <section className="hero">
      <div className="hero-content">
        <h1 className="hero-title">Dress Like A Boss</h1>
        <p className="hero-desc">
          Dress like a boss, feel like a boss. Step into every room with
          confidence and style. This outfit is not an outfit — it&apos;s a
          power move.
        </p>
        <div className="hero-search">
          <input type="text" placeholder="" className="search-input" />
          <button className="btn-search">Search</button>
        </div>
      </div>
      <div className="hero-image">
        <img src={heroImg} alt="Fashion model" />
      </div>
    </section>
  );
}
