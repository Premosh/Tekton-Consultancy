import { Link, useSearchParams } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowUpRight, MapPin } from "lucide-react";

export default function ProjectDirectory({ projects }) {
  const [params, setParams] = useSearchParams();
  const status = params.get("status") === "ongoing" ? "ongoing" : "completed";
  const statusProjects = projects.filter((project) => project.status === status);
  const categories = [...new Set(statusProjects.map((project) => project.category))].sort();
  const category = categories.includes(params.get("category")) ? params.get("category") : "All";
  const visible = category === "All" ? statusProjects : statusProjects.filter((project) => project.category === category);

  function updateFilters(nextStatus, nextCategory = "All") {
    const next = new URLSearchParams();
    if (nextStatus !== "completed") next.set("status", nextStatus);
    if (nextCategory !== "All") next.set("category", nextCategory);
    setParams(next);
  }

  return (
    <section className="portfolio-directory" aria-label="Project portfolio">
      <div className="portfolio-toolbar">
        <div className="portfolio-status" aria-label="Project status" role="group">
          {["completed", "ongoing"].map((item) => (
            <button key={item} type="button" aria-pressed={status === item} onClick={() => updateFilters(item)}>{item}</button>
          ))}
        </div>
        <p className="portfolio-count" aria-live="polite">{visible.length} {visible.length === 1 ? "project" : "projects"}</p>
      </div>
      <div className="portfolio-categories" role="group" aria-label="Project category">
        {["All", ...categories].map((item) => (
          <button key={item} type="button" aria-pressed={category === item} onClick={() => updateFilters(status, item)}>{item}</button>
        ))}
      </div>
      <div className="portfolio-grid">
        <AnimatePresence initial={false} mode="popLayout">
          {visible.map((project, index) => (
            <motion.article
              className="portfolio-card" key={project.id} layout
              initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: 8 }}
              transition={{ duration: 0.3, delay: Math.min(index * 0.04, 0.2) }}
            >
              <Link to={`/projects/${project.id}`} className="portfolio-card-link">
                <div className="portfolio-card-image">
                  <img src={project.image} alt="" loading="lazy" />
                  <span className="portfolio-card-arrow" aria-hidden="true"><ArrowUpRight size={20} /></span>
                </div>
                <div className="portfolio-card-copy">
                  <span className="portfolio-category">{project.category}</span>
                  <h2>{project.title}</h2>
                  <p><MapPin size={14} aria-hidden="true" /> {project.location}</p>
                </div>
              </Link>
            </motion.article>
          ))}
        </AnimatePresence>
      </div>
      {visible.length === 0 && <p className="portfolio-empty">No {status} projects are available yet.</p>}
    </section>
  );
}
