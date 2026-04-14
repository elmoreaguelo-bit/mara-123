import { useState } from 'react';

const slides = [
  {
    img: "https://images.pexels.com/photos/31202763/pexels-photo-31202763.jpeg?auto=compress&cs=tinysrgb&h=650&w=940",
    alt: "Man in red velvet blazer",
  },
  {
    img: "https://images.pexels.com/photos/33224963/pexels-photo-33224963.jpeg?auto=compress&cs=tinysrgb&h=650&w=940",
    alt: "Fashion editorial woman",
  },
  {
    img: "https://images.pexels.com/photos/33666789/pexels-photo-33666789.jpeg?auto=compress&cs=tinysrgb&h=650&w=940",
    alt: "Stylish couple editorial",
  },
];

export function FinalCall() {
  const [current, setCurrent] = useState(0);

  const prev = () => setCurrent((c) => (c === 0 ? slides.length - 1 : c - 1));
  const next = () => setCurrent((c) => (c === slides.length - 1 ? 0 : c + 1));

  const visible = [
    slides[(current) % slides.length],
    slides[(current + 1) % slides.length],
    slides[(current + 2) % slides.length],
  ];

  return (
    <section className="final-section">
      <div className="final-inner">
        <div className="final-left">
          <img
            src={visible[0].img}
            alt={visible[0].alt}
            className="final-main-img"
          />
          <button className="carousel-btn carousel-btn-left" onClick={prev} aria-label="Previous">
            &#8592;
          </button>
        </div>
        <div className="final-center">
          <h2 className="final-title">Final Call for Elegance.</h2>
          <div className="final-thumbs">
            <img src={visible[1].img} alt={visible[1].alt} className="final-thumb" />
            <img src={visible[2].img} alt={visible[2].alt} className="final-thumb" />
          </div>
        </div>
        <button className="carousel-btn carousel-btn-right" onClick={next} aria-label="Next">
          &#8594;
        </button>
      </div>
    </section>
  );
}
