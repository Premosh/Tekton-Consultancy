import SectionTitle from "../common/SectionTitle";
export default function Process({ steps }) {
  return (
    <section className="section">
      <SectionTitle
        eyebrow="The Tekton way"
        title="A clearer way to build."
        text="Good outcomes come from a good process. We keep the work visible, practical and collaborative."
      />
      <div className="mt-14 grid grid-cols-4 gap-5 max-md:grid-cols-1">
        {steps.map((step) => (
          <article key={step.number} className="border-t-2 border-accent pt-5">
            <span className="font-display text-xs font-semibold text-[#b32025]">
              {step.number}
            </span>
            <h3 className="mt-8 font-display text-2xl font-semibold">
              {step.title}
            </h3>
            <p className="text-sm leading-7 text-muted">{step.text}</p>
          </article>
        ))}
      </div>
    </section>
  );
}
