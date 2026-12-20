import { ArrowUpRight, ChevronRight } from "lucide-react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import SectionTitle from "../common/SectionTitle";

export default function Services({
  services,
  limit,
  variant = "full",
  showViewAll = false,
}) {
  const visible = limit
    ? services.filter((service) => service.featured).slice(0, limit)
    : services;
  if (variant === "full") {
    return (
      <section className="services-directory" id="services">
        <div className="services-directory-heading">
          <p className="eyebrow">Our expertise</p>
          <h2>Service disciplines</h2>
        </div>
        <div className="services-directory-list">
          {visible.map((service, index) => (
            <motion.article
              className="services-directory-row"
              key={service.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.45, ease: "easeOut" }}
            >
              <div className="services-directory-image">
                <img src={service.image} alt="" loading="lazy" />
              </div>
              <div className="services-directory-copy">
                <span className="services-directory-number">{String(index + 1).padStart(2, "0")}</span>
                <h3>{service.title}</h3>
                <p>{service.text}</p>
                <Link to="/contact" className="services-directory-link">
                  Discuss this service <ArrowUpRight size={16} />
                </Link>
              </div>
            </motion.article>
          ))}
        </div>
      </section>
    );
  }
  return (
    <section className="section" id="services">
      <div className="flex items-end justify-between gap-8 max-md:block">
        <SectionTitle
          eyebrow="What we do"
          title={
            variant === "preview"
              ? "Four disciplines. One point of accountability."
              : "The whole project, held together."
          }
          text={
            variant === "preview"
              ? "The right expertise at the right moment, without losing sight of the whole."
              : "We connect concept, technical performance, experience and delivery into one coherent project journey."
          }
        />
        {showViewAll && (
          <Link className="text-link shrink-0" to="/services">
            View all services <ArrowUpRight size={16} />
          </Link>
        )}
      </div>
      <div
        className={
          variant === "preview" ? "service-grid mt-10" : "service-grid"
        }
      >
        {visible.map((service) => (
          <article className="service-card" key={service.id}>
            <img src={service.image} alt={service.title} loading="lazy" />
            <div>
              <span className="number">{service.number}</span>
              <h3>{service.title}</h3>
              <p className="muted">{service.text}</p>
              {variant === "full" && (
                <p className="mt-4 text-sm leading-7 text-muted">
                  Tekton keeps the brief, the technical decisions and the built result in the same conversation.
                </p>
              )}
              <Link to="/contact" className="text-link">
                {variant === "preview" ? "Learn more" : "Discuss this service"}{" "}
                <ChevronRight size={16} />
              </Link>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
