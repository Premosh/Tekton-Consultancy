import { ArrowUpRight, Phone } from "lucide-react";
import SectionTitle from "../common/SectionTitle";
export default function Contact({ company }) {
  return (
    <section className="contact section" id="contact">
      <div>
        <SectionTitle
          eyebrow="Let’s build"
          title="Have a project in mind?"
          text="Tell us a little about it. We’ll get back to you soon."
        />
        <div className="contact-details">
          {company.phones.map((p) => (
            <a key={p} href={"tel:" + p}>
              <Phone size={17} />
              {p}
            </a>
          ))}
          <p>{company.location}</p>
          {company.emails?.map((email) => (
            <a key={email} href={`mailto:${email}`}>
              {email}
            </a>
          ))}
        </div>
      </div>
      <form onSubmit={(e) => e.preventDefault()}>
        <label>
          Name
          <input placeholder="Your name" required />
        </label>
        <label>
          Email or phone
          <input placeholder="How can we reach you?" required />
        </label>
        <label>
          Tell us about the project
          <textarea rows="4" placeholder="A few details about your project…" />
        </label>
        <button className="button button-dark" type="submit">
          Send enquiry <ArrowUpRight size={18} />
        </button>
      </form>
    </section>
  );
}
