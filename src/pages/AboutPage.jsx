import About from "../components/sections/About";
import SectionTitle from "../components/common/SectionTitle";
export default function AboutPage({ data }) {
  return (
    <main>
      <section className="page-intro">
        <p className="eyebrow">About Tekton</p>
        <h1>
          Connected thinking.
          <br />
          Built to last.
        </h1>
        <p className="hero-text">
          Tekton is an integrated design and delivery practice based in Nepal.
        </p>
      </section>
      <About values={data.values} variant="full" />
      <section className="section detail-copy">
        <SectionTitle
          eyebrow="Our story"
          title="The value is in the connection."
          text="Tekton brings four disciplines into one accountable practice. That means fewer gaps between concept and construction, stronger decisions under pressure and a better result for the people who use the building."
        />
        <div className="detail-columns process-cards">
          <p>
            <b>01 — Listen</b>
            <br />
            We establish the brief, the context and the opportunity.
          </p>
          <p>
            <b>02 — Plan</b>
            <br />
            We coordinate design, engineering and experience into one direction.
          </p>
          <p>
            <b>03 — Deliver</b>
            <br />
            We stay close through delivery, protecting the intent all the way through.
          </p>
        </div>
      </section>
      <section className="section border-t border-line">
        <SectionTitle
          eyebrow="Our people"
          title="A team that stays close."
          text="Project leadership, site coordination and specialist partners work together around one shared outcome: a well-built space."
        />
        <div className="mt-10 grid grid-cols-3 gap-5 max-md:grid-cols-1">
          <div className="bg-[#1b1b1b] p-6">
            <b>Project leadership</b>
            <p className="muted text-sm">
              Clear decisions and accountable delivery.
            </p>
          </div>
          <div className="bg-[#1b1b1b] p-6">
            <b>Site coordination</b>
            <p className="muted text-sm">
              Practical oversight where the work happens.
            </p>
          </div>
          <div className="bg-[#1b1b1b] p-6">
            <b>Trusted partners</b>
            <p className="muted text-sm">
              Skilled specialists brought in at the right time.
            </p>
          </div>
        </div>
      </section>
    </main>
  );
}
