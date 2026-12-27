import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

const SLIDES = [
  {
    cls: "s1",
    kicker: "Build Your Own Bundle",
    big: "@ ₹1,999",
    sub: "Pick any 4 plants, pots or tools",
    cta: "SHOP NOW",
    to: "/shop",
  },
  {
    cls: "s2",
    title: "Bring life to your space",
    sub: "Healthy plants delivered to your door",
    cta: "Explore Plants",
    to: "/shop?cat=Plants",
  },
  {
    cls: "s3",
    title: "Verified gardeners at your doorstep",
    sub: "Lawn care, pruning and home gardening",
    cta: "Book a Gardener",
    to: "/services",
  },
];

export default function Carousel() {
  const [i, setI] = useState(0);
  const n = SLIDES.length;

  useEffect(() => {
    const t = setInterval(() => setI((x) => (x + 1) % n), 5000);
    return () => clearInterval(t);
  }, [n, i]);

  return (
    <section className="carousel">
      <div
        className="car-track"
        style={{ transform: `translateX(-${i * 100}%)` }}
      >
        {SLIDES.map((s) => (
          <div className={`slide ${s.cls}`} key={s.cls}>
            <div className="slide-inner">
              {s.kicker && <p className="kick">{s.kicker}</p>}
              {s.big && <div className="big">{s.big}</div>}
              {s.title && <h2>{s.title}</h2>}
              <p className="sub">{s.sub}</p>
              <Link to={s.to} className="btn yellow cta">
                {s.cta}
              </Link>
            </div>
          </div>
        ))}
      </div>
      <button
        className="car-arrow left"
        onClick={() => setI((i - 1 + n) % n)}
        aria-label="Previous"
      >
        ‹
      </button>
      <button
        className="car-arrow right"
        onClick={() => setI((i + 1) % n)}
        aria-label="Next"
      >
        ›
      </button>
      <div className="dots">
        {SLIDES.map((s, k) => (
          <button
            key={s.cls}
            className={k === i ? "dot on" : "dot"}
            onClick={() => setI(k)}
            aria-label={`Slide ${k + 1}`}
          />
        ))}
      </div>
    </section>
  );
}
