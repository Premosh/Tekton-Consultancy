import { Link, useParams } from "react-router-dom";
export default function ProjectDetailPage({ data }) {
  const { projectId } = useParams();
  const project = data.projects.find((item) => item.id === projectId);
  if (!project)
    return (
      <main>
        <section className="page-intro">
          <h1>Project not found.</h1>
          <Link className="text-link" to="/projects">
            Back to projects
          </Link>
        </section>
      </main>
    );
  return (
    <main>
      <section className="page-intro">
        <p className="eyebrow">
          {project.category} · {project.status}
        </p>
        <h1>{project.title}</h1>
        <p className="hero-text">{project.location} · {project.year}</p>
      </section>
      <section className="section">
        <img
          className="h-[65vh] w-full object-cover"
          src={project.image}
          alt={project.imageSource ? `Representative image for ${project.category}` : project.title}
        />
        {project.imageSource && <p className="mt-3 text-xs text-muted">Representative stock image · <a className="underline underline-offset-2" href={project.imageSource}>View source</a></p>}
        <div className="mt-12 max-w-2xl">
            <p className="eyebrow">Tekton on the project</p>
          <h2 className="font-display text-4xl font-semibold">
            Designed as one connected system.
          </h2>
          <p className="mt-5 leading-8 text-muted">{project.description}</p>
          {project.consultant && <p className="mt-4 text-sm font-semibold text-muted">Consultant: {project.consultant}</p>}
        </div>
      </section>
    </main>
  );
}
