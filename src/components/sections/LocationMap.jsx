export default function LocationMap({ company }) {
  const mapUrl = "https://maps.app.goo.gl/qiTGzZgEXiJtxn5Y9";
  return (
    <section className="section border-t border-line pt-24">
      <div className="mb-8">
        <p className="eyebrow">Find us</p>
        <h2 className="font-display text-4xl font-semibold tracking-[-.05em]">
          Visit our office.
        </h2>
        <p className="mt-3 text-sm text-muted">Use the exact Google Maps location below to find our office.</p>
      </div>
      <div className="h-[360px] overflow-hidden bg-[#dfe3dc]">
        <iframe
          className="h-full w-full border-0"
          title="Tekton Consultancy office location map"
          loading="lazy"
          src="https://www.openstreetmap.org/export/embed.html?bbox=85.2975%2C27.6775%2C85.3120%2C27.6883&layer=mapnik&marker=27.682883355666096%2C85.30477499632768"
        />
      </div>
      <a className="text-link" href={mapUrl} target="_blank" rel="noreferrer">
        Open exact location in Google Maps ↗
      </a>
    </section>
  );
}
