import { ArrowUpRight, Check } from "lucide-react";
import { Link } from "react-router-dom";
import SectionTitle from "../common/SectionTitle";
export default function About({
  values,
  stats,
  variant = "full",
  showViewAll = false,
}) {
  return (
    <section className="about section" id="about">
      <div className="about-image">
        <img
          src="https://images.unsplash.com/photo-1504307651254-35680f356dfd?auto=format&fit=crop&w=1200&q=85"
          alt="Tekton integrated design and delivery team"
          loading="lazy"
        />
        <span className="stamp">
          DESIGN
          <br />
          DELIVER
        </span>
      </div>
      <div>
        <SectionTitle
          eyebrow="Why Tekton"
          title={
            variant === "preview"
              ? "One practice. Four disciplines."
              : "The value is in the connection."
          }
          text={
            variant === "preview"
              ? "Architecture, engineering, interiors and project management working together from the first conversation to handover."
              : "Tekton brings architecture, engineering, interior design and project management into one accountable practice. That connection makes better decisions possible and keeps design intent alive through delivery."
          }
        />
        {variant === "preview" ? (
          <div className="mt-8 grid grid-cols-3 gap-3">
            {stats?.slice(0, 3).map((stat) => (
              <div key={stat.label}>
                <strong className="font-display text-3xl font-semibold">
                  {stat.value}
                </strong>
                <span className="mt-1 block text-xs text-muted">
                  {stat.label}
                </span>
              </div>
            ))}
          </div>
        ) : (
          <>
            <div className="values">
              {values.map((value) => (
                <p key={value}>
                  <Check size={17} />
                  {value}
                </p>
              ))}
            </div>
            <div className="mt-8 grid grid-cols-2 gap-5 text-sm leading-7 text-muted">
              <p>
                <b className="text-ink">Mission</b>
                <br />
                To make the built environment more considered, resilient and useful through integrated practice.
              </p>
              <p>
                <b className="text-ink">Vision</b>
                <br />
                To be Nepal’s most trusted integrated design and delivery practice.
              </p>
            </div>
          </>
        )}
        {showViewAll && (
          <Link className="text-link" to="/about">
            Learn more about Tekton <ArrowUpRight size={16} />
          </Link>
        )}
      </div>
    </section>
  );
}
