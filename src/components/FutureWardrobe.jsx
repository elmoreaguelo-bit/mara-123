export function FutureWardrobe({ modelImg1, modelImg2 }) {
  return (
    <section className="future-section">
      <div className="future-content">
        <p className="future-release">Release 001</p>
        <h2 className="future-title">Unlock the Future of Your Wardrobe</h2>
        <p className="future-desc">
          Our new collection is designed to blur the line between digital art
          and high-fashion. Experience high-shine chrome, luxury textures, and
          unashamed glamour.
        </p>
        <div className="future-actions">
          <a href="#" className="btn-dark">View Collection</a>
          <a href="#" className="btn-outline">Join Waitlist</a>
        </div>
      </div>
      <div className="future-images">
        <img src={modelImg1} alt="Fashion editorial 1" className="future-img future-img-back" />
        <img src={modelImg2} alt="Fashion editorial 2" className="future-img future-img-front" />
      </div>
    </section>
  );
}
