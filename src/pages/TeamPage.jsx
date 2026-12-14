import SectionTitle from "../components/common/SectionTitle";

function People({ people }) {
  return (
    <div className="grid grid-cols-2 gap-5 max-md:grid-cols-1">
      {people.map((person) => (
        <article key={person.name} className="border-t-2 border-accent bg-[#1b1b1b] p-7 transition hover:bg-[#222]">
          {person.photoUrl ? <img className="mb-6 h-24 w-24 rounded-full object-cover" src={person.photoUrl} alt={person.name} loading="lazy" /> : <div className="mb-6 grid h-24 w-24 place-items-center rounded-full bg-accent font-display text-xl font-semibold" aria-label={`${person.name} photo placeholder`}>{person.name.split(" ").map((part) => part[0]).join("").slice(0, 2)}</div>}
          <h3 className="font-display text-2xl font-semibold text-[#f4f4f1]">{person.name}</h3>
          <p className="mt-1 text-sm font-bold uppercase tracking-[.12em] text-[#b32025]">
            {person.role}
          </p>
          <p className="mt-4 text-sm leading-7 text-muted">{person.bio}</p>
        </article>
      ))}
    </div>
  );
}

export default function TeamPage({ data }) {
  return (
    <main>
      <section className="page-intro">
        <p className="eyebrow">People behind the work</p>
        <h1>
          Experience that
          <br />
          keeps projects moving.
        </h1>
        <p className="hero-text">
          Meet the board and delivery team bringing clarity, care and
          accountability to every Tekton engagement.
        </p>
      </section>
      <section className="section">
        <SectionTitle
          eyebrow="Board of directors"
          title="Long-term thinking. Grounded decisions."
          text="Our board protects the values, standards and relationships that shape the company."
        />
        <div className="mt-12">
          <People people={data.board} />
        </div>
      </section>
      <section className="section border-t border-line">
        <SectionTitle
          eyebrow="Project team"
          title="Close to the work."
          text="The people coordinating the details, solving problems and keeping the work connected."
        />
        <div className="mt-12">
          <People people={data.team} />
        </div>
      </section>
      <section className="section bg-[#1a1a1a] text-white">
        <p className="eyebrow">Work with Tekton</p>
        <h2 className="max-w-3xl font-display text-5xl font-semibold tracking-[-.05em]">
          Good buildings come from good teams.
        </h2>
        <a className="button button-accent mt-8" href="/contact">
          Start a conversation
        </a>
      </section>
    </main>
  );
}
