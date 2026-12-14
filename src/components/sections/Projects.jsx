import { useState } from "react";
import { ArrowUpRight } from "lucide-react";
import { Link } from "react-router-dom";
import SectionTitle from "../common/SectionTitle";
export default function Projects({
  projects,
  limit,
  variant = "full",
  showViewAll = false,
}) {
  const [filter, setFilter] = useState("All");
  const source = limit
    ? projects.filter((project) => project.featured).slice(0, limit)
    : projects;
  const categories = [
    "All",
    ...new Set(source.map((project) => project.category)),
  ];
  const visible =
    filter === "All"
      ? source
      : source.filter((project) => project.category === filter);
  return (
    <section className="section projects" id="projects">
      <div className="flex items-end justify-between gap-8 max-md:block">
        <SectionTitle
          eyebrow="Selected work"
          title={
            variant === "preview"
              ? "Spaces with a point of view."
              : "Every project has a story."
          }
        />
        {showViewAll && (
          <Link className="text-link shrink-0" to="/projects">
            View all projects <ArrowUpRight size={16} />
          </Link>
        )}
      </div>
      {variant === "full" && (
        <div className="my-10 flex flex-wrap gap-2">
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => setFilter(category)}
              className={
                filter === category
                  ? "border border-ink bg-[#f4f4f1] px-4 py-2 text-xs font-bold text-[#111]"
                  : "border border-line px-4 py-2 text-xs font-bold text-muted hover:border-ink hover:text-ink"
              }
            >
              {category}
            </button>
          ))}
        </div>
      )}
      <div className="project-grid">
        {visible.map((project, index) => (
          <Link
            to={`/projects/${project.id}`}
            className={index === 0 ? "project-card featured" : "project-card"}
            key={project.id}
          >
            <img src={project.image} alt={project.title} loading="lazy" />
            <div className="project-meta">
              <span>
                {project.category} · {project.year}
              </span>
              <h3>{project.title}</h3>
              <p>{project.location}</p>
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
}
