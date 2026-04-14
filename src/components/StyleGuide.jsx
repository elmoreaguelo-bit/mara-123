const steps = [
  {
    img: "https://images.pexels.com/photos/17386986/pexels-photo-17386986.jpeg?auto=compress&cs=tinysrgb&h=650&w=940",
    title: "Define Your Signature Style for Confidence",
    desc: "Refine your wardrobe feel and find confidence in every outfit you wear. Learn how to identify and articulate your personal aesthetic.",
    cta: "Discover More",
  },
  {
    img: "https://images.pexels.com/photos/8893908/pexels-photo-8893908.jpeg?auto=compress&cs=tinysrgb&h=650&w=940",
    title: "Step 1: Edit Your Closet for maximum impact",
    desc: "Identify your wardrobe goals and declutter efficiently to build a lean, curated wardrobe of high-impact pieces. Focus on fit and quality.",
    cta: "Next Step",
  },
  {
    img: "https://images.pexels.com/photos/5704718/pexels-photo-5704718.jpeg?auto=compress&cs=tinysrgb&h=650&w=940",
    title: "Step 2: Master Basic Outfits for versatile style",
    desc: "Perfect the foundation of any outfit with essential base layers and classic pieces. Learn simple pairings that elevate your daily look.",
    cta: "Continue",
  },
];

export function StyleGuide() {
  return (
    <section className="guide-section">
      <h2 className="guide-title">
        Unlock Your Style: A Simple Guide to Dressing Your Potential
      </h2>
      <div className="guide-grid">
        {steps.map((s) => (
          <div key={s.title} className="guide-card">
            <img src={s.img} alt={s.title} className="guide-img" />
            <h3 className="guide-card-title">{s.title}</h3>
            <p className="guide-card-desc">{s.desc}</p>
            <a href="#" className="btn-dark-sm">{s.cta}</a>
          </div>
        ))}
      </div>
    </section>
  );
}
