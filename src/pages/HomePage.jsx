import { useEffect, useState } from "react";
import { ArrowUpRight } from "lucide-react";
import { Link } from "react-router-dom";
import { motion, useReducedMotion } from "framer-motion";
import RevealSection from "../components/common/RevealSection";
import LocationMap from "../components/sections/LocationMap";

const MotionLink = motion.create(Link);
const heroItem = {
  hidden: { opacity: 0, y: 18 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.55, ease: [0.22, 1, 0.36, 1] } },
};
const cardItem = {
  hidden: { opacity: 0, y: 18 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.45 } },
};

export default function HomePage({ data }) {
  const [activeSlide, setActiveSlide] = useState(0);
  const reducedMotion = useReducedMotion();
  const slides = data.hero.slides || [{ image: data.hero.image }];
  useEffect(() => {
    if (reducedMotion || slides.length < 2) return undefined;
    const timer = window.setInterval(() => setActiveSlide((current) => (current + 1) % slides.length), 6000);
    return () => window.clearInterval(timer);
  }, [slides.length, reducedMotion]);
  const [leadProject, ...otherProjects] = data.projects.filter((project) => project.featured);
  return (
    <main className="tekton-home">
      <section className="tk-hero">
        <motion.div className="tk-hero-copy motion-hero" initial="hidden" animate="visible" variants={{ visible: { transition: { staggerChildren: 0.12, delayChildren: 0.1 } } }}>
          <motion.p variants={heroItem} className="eyebrow">{data.hero.eyebrow}</motion.p>
          <motion.h1 variants={heroItem}>{data.hero.title}</motion.h1>
          <motion.p variants={heroItem} className="tk-hero-intro">{data.hero.text}</motion.p>
          <motion.div variants={heroItem}><MotionLink whileHover={{ y: -3 }} whileTap={{ scale: 0.97 }} className="button button-accent" to="/contact">Start a conversation <ArrowUpRight size={18} /></MotionLink></motion.div>
        </motion.div>
        <div className="tk-hero-image">
          <div className="tk-carousel" aria-label="Featured Tekton imagery">
            {slides.map((slide, index) => {
              const position = index === activeSlide ? "active" : index === (activeSlide + 1) % slides.length ? "next" : index === (activeSlide - 1 + slides.length) % slides.length ? "previous" : "hidden";
              return <img key={slide.image} className={`tk-carousel-slide ${position}`} src={slide.image} alt={slide.title || "Tekton architecture and design practice"} />;
            })}
          </div>
          <div className="tk-carousel-dots">{slides.map((slide, index) => <motion.button whileHover={{ scaleY: 2 }} whileTap={{ scale: 0.9 }} key={slide.image} className={index === activeSlide ? "active" : ""} onClick={() => setActiveSlide(index)} aria-label={`Show slide ${index + 1}`} aria-pressed={index === activeSlide} />)}</div>
        </div>
        <div className="tk-hero-side">TEKTON / BUILT WITH INTENT</div>
      </section>

      <RevealSection className="tk-proof motion-reveal">
        <div className="tk-proof-label"><span>TEKTON / 2026</span><strong>BUILT ON<br />CLARITY.</strong></div>
        <div className="tk-proof-stats">
          {data.stats.slice(0, 4).map((stat) => <div key={stat.label}><strong>{stat.value}</strong><span>{stat.label}</span></div>)}
        </div>
        <Link className="tk-proof-link" to="/contact">Start a project <ArrowUpRight size={18} /></Link>
      </RevealSection>

      <RevealSection className="tk-manifesto motion-reveal">
        <span className="tk-index">THE PRACTICE</span>
        <h2>Good work happens when every decision moves in the same direction.</h2>
        <p>Tekton brings architecture, engineering, interiors and delivery into one clear conversation—so ambitious ideas become useful, lasting places.</p>
      </RevealSection>

      <RevealSection className="tk-disciplines motion-reveal">
        <div className="tk-section-label"><p>What we bring</p></div>
        <motion.div className="tk-discipline-grid" initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.15 }} variants={{ visible: { transition: { staggerChildren: 0.08 } } }}>
          {data.services.map((service, index) => (
            <MotionLink to="/services" className="tk-discipline" key={service.id} variants={cardItem} whileHover={{ y: -5 }} whileTap={{ scale: 0.98 }}>
              <img src={service.image} alt="" className="tk-discipline-image" loading="lazy" />
              <span>0{index + 1}</span><h3>{service.title}</h3><p>{service.text}</p>
            </MotionLink>
          ))}
        </motion.div>
      </RevealSection>

      <RevealSection className="tk-work motion-reveal">
        <div className="tk-section-label"><p>Selected work</p><Link to="/projects">View all <ArrowUpRight size={15} /></Link></div>
        <MotionLink to={`/projects/${leadProject.id}`} className="tk-feature-project" whileHover={{ scale: 1.005 }} whileTap={{ scale: 0.99 }}>
          <img src={leadProject.image} alt={leadProject.title} />
          <div><p>{leadProject.category} · {leadProject.location}</p><h2>{leadProject.title}</h2><span>View case study <ArrowUpRight size={18} /></span></div>
        </MotionLink>
        <div className="tk-project-list">
          {otherProjects.map((project, index) => <MotionLink to={`/projects/${project.id}`} key={project.id} whileHover={{ x: 5 }} whileTap={{ scale: 0.99 }}><span>0{index + 2}</span><strong>{project.title}</strong><small>{project.category} · {project.location}</small><ArrowUpRight size={17} /></MotionLink>)}
        </div>
      </RevealSection>

      <RevealSection className="tk-statement motion-reveal"><p className="eyebrow">A longer view</p><h2>We build for the life of a building, not just the moment it opens.</h2><MotionLink whileHover={{ x: 5 }} whileTap={{ scale: 0.97 }} className="text-link" to="/about">Meet the practice <ArrowUpRight size={16} /></MotionLink></RevealSection>
      <LocationMap company={data.company} />
    </main>
  );
}
