import { useEffect, useState } from "react";
import { ArrowUpRight } from "lucide-react";
import { Link } from "react-router-dom";
import LocationMap from "../components/sections/LocationMap";

export default function HomePage({ data }) {
  const [activeSlide, setActiveSlide] = useState(0);
  const slides = data.hero.slides || [{ image: data.hero.image }];
  useEffect(() => {
    const timer = window.setInterval(() => setActiveSlide((current) => (current + 1) % slides.length), 6000);
    return () => window.clearInterval(timer);
  }, [slides.length]);
  const [leadProject, ...otherProjects] = data.projects;
  return (
    <main className="tekton-home">
      <section className="tk-hero">
        <div className="tk-hero-copy">
          <p className="eyebrow">{data.hero.eyebrow}</p>
          <h1>{data.hero.title}</h1>
          <p className="tk-hero-intro">{data.hero.text}</p>
          <Link className="button button-accent" to="/contact">Start a conversation <ArrowUpRight size={18} /></Link>
        </div>
        <div className="tk-hero-image">
          <div className="tk-carousel" aria-label="Featured Tekton imagery">
            {slides.map((slide, index) => {
              const position = index === activeSlide ? "active" : index === (activeSlide + 1) % slides.length ? "next" : index === (activeSlide - 1 + slides.length) % slides.length ? "previous" : "hidden";
              return <img key={slide.image} className={`tk-carousel-slide ${position}`} src={slide.image} alt={slide.title || "Tekton architecture and design practice"} />;
            })}
          </div>
          <div className="tk-carousel-dots">{slides.map((slide, index) => <button key={slide.image} className={index === activeSlide ? "active" : ""} onClick={() => setActiveSlide(index)} aria-label={`Show slide ${index + 1}`} />)}</div>
        </div>
        <div className="tk-hero-side">TEKTON / INTEGRATED PRACTICE</div>
      </section>

      <section className="tk-manifesto">
        <span className="tk-index">01 — THE PRACTICE</span>
        <h2>Good work happens when every decision belongs to the same conversation.</h2>
        <p>Tekton connects architecture, engineering, interiors and project management to make buildings more coherent, resilient and useful.</p>
      </section>

      <section className="tk-disciplines">
        <div className="tk-section-label"><span>02</span><p>What we bring</p></div>
        <div className="tk-discipline-grid">
          {data.services.map((service, index) => (
            <Link to="/services" className="tk-discipline" key={service.id}>
              <img src={service.image} alt="" className="tk-discipline-image" loading="lazy" />
              <span>0{index + 1}</span><h3>{service.title}</h3><p>{service.text}</p>
            </Link>
          ))}
        </div>
      </section>

      <section className="tk-work">
        <div className="tk-section-label"><span>03</span><p>Selected work</p><Link to="/projects">View all <ArrowUpRight size={15} /></Link></div>
        <Link to={`/projects/${leadProject.id}`} className="tk-feature-project">
          <img src={leadProject.image} alt={leadProject.title} />
          <div><p>{leadProject.category} · {leadProject.location}</p><h2>{leadProject.title}</h2><span>View case study <ArrowUpRight size={18} /></span></div>
        </Link>
        <div className="tk-project-list">
          {otherProjects.map((project, index) => <Link to={`/projects/${project.id}`} key={project.id}><span>0{index + 2}</span><strong>{project.title}</strong><small>{project.category} · {project.location}</small><ArrowUpRight size={17} /></Link>)}
        </div>
      </section>

      <section className="tk-statement"><p className="eyebrow">A longer view</p><h2>We design for the life of a building, not just the moment it opens.</h2><Link className="text-link" to="/about">Discover Tekton <ArrowUpRight size={16} /></Link></section>
      <LocationMap company={data.company} />
    </main>
  );
}
