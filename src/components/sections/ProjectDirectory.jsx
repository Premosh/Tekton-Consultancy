import { Link, useSearchParams } from "react-router-dom";

export default function ProjectDirectory({ projects }) {
  const [params, setParams] = useSearchParams();
  const status = params.get("status") === "ongoing" ? "ongoing" : "completed";
  const visible = projects.filter((project) => project.status === status);
  const setStatus = (next) => setParams({ status: next });
  return (
    <section className="project-directory bg-[#151515] px-[8vw] py-20 max-md:py-14">
      <nav
        className="mb-16 flex justify-center gap-7 text-xl font-bold uppercase max-md:mb-10 max-md:gap-4 max-md:text-sm"
        aria-label="Project status"
      >
        <button
          onClick={() => setStatus("completed")}
          className={
            status === "completed"
              ? "border-x-4 border-accent px-5 text-accent"
              : "border-x-4 border-line px-5 text-muted"
          }
        >
          Completed
        </button>
        <button
          onClick={() => setStatus("ongoing")}
          className={
            status === "ongoing"
              ? "border-x-4 border-accent px-5 text-accent"
              : "border-x-4 border-line px-5 text-muted"
          }
        >
          Ongoing
        </button>
      </nav>
      <div className="grid grid-cols-3 gap-5 max-lg:grid-cols-2 max-md:grid-cols-1">
        {visible.map((project) => (
          <Link
            key={project.id}
            to={`/projects/${project.id}`}
            className="group overflow-hidden bg-[#1b1b1b] shadow-sm transition hover:-translate-y-1 hover:shadow-lg"
          >
            <img
              className="h-52 w-full object-cover grayscale-[.25] transition duration-500 group-hover:scale-[1.03]"
              src={project.image}
              alt={project.title}
              loading="lazy"
            />
            <div className="min-h-24 p-5 text-center">
              <h2 className="font-display text-lg font-bold uppercase leading-tight text-accent underline decoration-1 underline-offset-2">
                {project.title}
              </h2>
              <p className="mt-2 text-xs uppercase tracking-[.12em] text-muted">
                {project.category} · {project.location}
              </p>
            </div>
          </Link>
        ))}
      </div>
      {visible.length === 0 && (
        <p className="py-16 text-center text-muted">
          Projects will be added here soon.
        </p>
      )}
    </section>
  );
}
