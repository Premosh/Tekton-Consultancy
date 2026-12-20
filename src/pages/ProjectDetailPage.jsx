import { Link, useParams } from "react-router-dom";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import CaseStudyMedia from "../components/sections/CaseStudyMedia";

export default function ProjectDetailPage({ data }) {
  const { projectId } = useParams();
  const project = data.projects.find((item) => item.id === projectId);
  if (!project) return (
    <main><section className="page-intro"><h1>Project not found.</h1>
      <Link className="text-link" to="/projects"><ArrowLeft size={16} /> Back to projects</Link>
    </section></main>
  );

  const source = project.imageSource || (project.image?.includes("images.unsplash.com") ? project.image : null);
  const related = data.projects.filter((item) => item.id !== project.id && item.status === project.status)
    .sort((a, b) => Number(b.category === project.category) - Number(a.category === project.category)).slice(0, 3);

  return (
    <main className="case-study">
      <section className="page-intro">
        <p className="eyebrow">{project.category} · {project.status}</p>
        <h1>{project.title}</h1>
        <p className="hero-text">{project.location} · {project.year}</p>
      </section>
      <div className="case-content">
        <Link className="case-back" to="/projects"><ArrowLeft size={16} /> All projects</Link>
        <figure className="case-figure">
          <img src={project.image} alt={source ? `Representative image for ${project.category}` : project.title} />
          {source && <figcaption>Representative stock image · <a href={source}>View source</a></figcaption>}
        </figure>
        <div className="case-overview">
          <div>
            <p className="eyebrow">Project overview</p>
            <h2>About the project</h2>
            <p className="case-description">{project.description}</p>
            {project.designFocus?.length > 0 && <div className="case-focus">
              <h3>Design focus</h3>
              <ul>{project.designFocus.map((focus, index) => <li key={focus}><span>{String(index + 1).padStart(2, "0")}</span>{focus}</li>)}</ul>
            </div>}
          </div>
          <aside className="case-facts" aria-label="Project facts">
            <h3>Project details</h3>
            <dl>
              <div><dt>Category</dt><dd>{project.category}</dd></div>
              <div><dt>Location</dt><dd>{project.location}</dd></div>
              <div><dt>Status</dt><dd className="capitalize">{project.status}</dd></div>
              {project.year && <div><dt>Project record</dt><dd>{project.year}</dd></div>}
              {project.consultant && <div><dt>Consultant</dt><dd>{project.consultant}</dd></div>}
            </dl>
          </aside>
        </div>
        {project.story?.length > 0 && <section className="case-story">
          <p className="eyebrow">Project story</p><h2>From brief to concept</h2>
          {project.story.map((paragraph, index) => <p className="case-story-paragraph" key={index}>{paragraph}</p>)}
        </section>}
        <CaseStudyMedia project={project} />
        {related.length > 0 && <section className="case-related">
          <p className="eyebrow">Continue exploring</p><h2>More projects</h2>
          <div className="case-related-grid">{related.map((item) => <Link to={`/projects/${item.id}`} key={item.id}>
            <img src={item.image} alt="" loading="lazy" />
            <div><span>{item.category} · {item.location}</span><h3>{item.title}</h3><ArrowUpRight size={18} aria-hidden="true" /></div>
          </Link>)}</div>
        </section>}
        <div className="case-contact"><h2>Discuss a project</h2><Link className="button button-accent" to="/contact">Get in touch <ArrowUpRight size={16} /></Link></div>
      </div>
    </main>
  );
}
