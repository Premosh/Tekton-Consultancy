import { ArrowLeft, ArrowRight, ArrowUpRight } from "lucide-react";
import { useEffect, useState } from "react";
export default function Hero({ hero }) {
  const slides = hero.slides || [{ image: hero.image, label: "Strategic advisory", title: "Tekton Consultancy" }];
  const [active, setActive] = useState(0);
  useEffect(() => {
    const timer = window.setInterval(() => setActive((current) => (current + 1) % slides.length), 5200);
    return () => window.clearInterval(timer);
  }, [slides.length]);
  const move = (direction) => setActive((current) => (current + direction + slides.length) % slides.length);
  return (
    <section className="hero" id="home">
      <div className="hero-copy">
        <p className="eyebrow">{hero.eyebrow}</p>
        <h1>
          {hero.title.split("\n").map((line, i) => (
            <span key={line}>
              {line}
              {i === 0 && <br />}
            </span>
          ))}
        </h1>
        <p className="hero-text">{hero.text}</p>
        <a className="button button-accent" href="/contact">
          Start a conversation <ArrowUpRight size={18} />
        </a>
      </div>
      <div className="hero-stage" aria-label="Featured projects">
        <div className="hero-slides">
          {slides.map((slide, index) => {
            const offset = (index - active + slides.length) % slides.length;
            const position = offset === 0 ? "active" : offset === 1 ? "next" : "previous";
            return <article key={slide.image + index} className={`hero-slide ${position}`}>
              <img src={slide.image} alt={slide.title} />
              <div className="hero-banner"><small>{slide.label}</small><strong>{slide.title}</strong></div>
            </article>;
          })}
        </div>
        <div className="hero-controls">
          <button type="button" aria-label="Previous slide" onClick={() => move(-1)}><ArrowLeft size={17} /></button>
          <span>{String(active + 1).padStart(2, "0")} / {String(slides.length).padStart(2, "0")}</span>
          <button type="button" aria-label="Next slide" onClick={() => move(1)}><ArrowRight size={17} /></button>
        </div>
      </div>
    </section>
  );
}
