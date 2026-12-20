export default function ProofBar({ stats }) {
  return (
    <section className="proof-bar grid grid-cols-4 border-y border-line bg-[#171717] px-[8vw] py-8 max-md:grid-cols-1 max-md:gap-6">
      {stats.map((stat) => (
        <div
          key={stat.label}
          className="border-r border-line last:border-0 max-md:border-r-0"
        >
          <strong className="font-display text-4xl font-semibold tracking-[-.05em] text-[#f4f4f1]">
            {stat.value}
          </strong>
          <span className="ml-3 text-sm text-muted">{stat.label}</span>
        </div>
      ))}
    </section>
  );
}
