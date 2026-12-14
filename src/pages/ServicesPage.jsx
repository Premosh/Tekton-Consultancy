import Services from "../components/sections/Services";
import Process from "../components/sections/Process";
import CallToAction from "../components/sections/CallToAction";
export default function ServicesPage({ data }) {
  return (
    <main>
      <section className="page-intro">
        <p className="eyebrow">Our services</p>
        <h1>
          One practice.
          <br />
          Every layer.
        </h1>
        <p className="hero-text">
          Architecture, engineering, interiors and project management held together from brief to handover.
        </p>
      </section>
      <Services services={data.services} variant="full" />
      <Process steps={data.process} />
      <CallToAction />
    </main>
  );
}
