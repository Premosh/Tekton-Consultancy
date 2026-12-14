import ProjectDirectory from "../components/sections/ProjectDirectory";
export default function ProjectsPage({ data }) {
  return (
    <main>
      <section className="page-intro">
        <p className="eyebrow">Our projects</p>
        <h1>
          Work that earns
          <br />
          its place.
        </h1>
        <p className="hero-text">
          Explore selected work across residential, hospitality and commercial projects.
        </p>
      </section>
      <ProjectDirectory projects={data.projects} />
    </main>
  );
}
