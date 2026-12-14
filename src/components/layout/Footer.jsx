import { Compass } from "lucide-react";
export default function Footer({ company }) {
  return (
    <footer>
      <div className="brand">
        <span className="brand-mark">
          <Compass size={21} />
        </span>
        <span>
          {company.shortName}
          <small>CONSULTANCY</small>
        </span>
      </div>
      <p>© 2026 Essence Technologies Pvt Ltd. All rights reserved.</p>
      {company.whatsapp && <a className="whatsapp" href={"https://wa.me/" + company.whatsapp}>WhatsApp us</a>}
    </footer>
  );
}
