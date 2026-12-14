import { ArrowUpRight } from "lucide-react";
import { Link } from 'react-router-dom';
export default function CallToAction() {
  return (
    <section className="cta">
      <p className="eyebrow">Have a vision?</p>
      <h2>Let’s make it real.</h2>
      <Link className="button button-light" to="/contact">
        Work with us <ArrowUpRight size={18} />
      </Link>
    </section>
  );
}
