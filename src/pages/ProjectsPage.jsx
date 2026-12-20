import ProjectDirectory from "../components/sections/ProjectDirectory";
export default function ProjectsPage({ data }) {
  return (
    <main className="portfolio-page">
      <section className="page-intro">
        <p className="eyebrow">Our projects</p>
        <h1>Work worth<br />its place.</h1>
        <p className="hero-text">Explore our work across residential, hospitality, commercial and civic spaces.</p>
      </section>
      <ProjectDirectory projects={data.projects} />
    </main>
  );
}
