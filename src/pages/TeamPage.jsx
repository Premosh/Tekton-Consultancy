import SectionTitle from "../components/common/SectionTitle";

function People({ people }) {
  return (
    <div className="people-grid">
      {people.map((person) => (
        <article key={person.name} className="person-card">
          <div className="person-photo-wrap person-photo-circle">
            {person.photoUrl ? <img className="person-photo" src={person.photoUrl} alt={`${person.name}, ${person.role}`} loading="lazy" /> : <div className="person-initials" aria-label={`Photo placeholder for ${person.name}`}>{person.name.split(" ").map((part) => part[0]).join("").slice(0, 2)}</div>}
          </div>
          <div className="person-card-copy">
          <h3 className="font-display text-2xl font-semibold text-[#f4f4f1]">{person.name}</h3>
          <p className="mt-1 text-sm font-bold uppercase tracking-[.12em] text-ink">
            {person.role}
          </p>
          <p className="mt-4 text-sm leading-7 text-muted">{person.bio}</p>
          </div>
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
