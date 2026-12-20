import Contact from "../components/sections/Contact";
import LocationMap from "../components/sections/LocationMap";
export default function ContactPage({ data }) {
  return (
    <main>
      <section className="page-intro">
        <p className="eyebrow">Contact</p>
        <h1>
          Bring us your
          <br />
          difficult brief.
        </h1>
        <p className="hero-text">
          Tell us what you are trying to make, solve or deliver. We’ll start with the right questions.
        </p>
      </section>
      <Contact company={data.company} />
      <LocationMap company={data.company} />
    </main>
  );
}
