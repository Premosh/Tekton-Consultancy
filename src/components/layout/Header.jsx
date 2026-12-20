import { useState } from "react";
import { Link, NavLink } from "react-router-dom";
import { Compass, Menu, Phone, X } from "lucide-react";

export default function Header({ company }) {
  const [open, setOpen] = useState(false);
  const links = [
    ["Home", "/"],
    ["About", "/about"],
    ["Services", "/services"],
    ["Projects", "/projects"],
    ["Team", "/team"],
    ["Contact", "/contact"],
  ];
  return (
    <header className="site-header">
      <div className="utility-bar"><span>TEKTON / INTEGRATED PRACTICE</span><span>ARCHITECTURE / ENGINEERING / DELIVERY</span></div>
      <div className="nav">
      <Link className="brand" to="/">
        <span className="brand-mark">
          <Compass size={21} />
        </span>
        <span>
          {company.shortName}
          <small>ARCHITECTURE · DELIVERY</small>
        </span>
      </Link>
      <button
        className="menu-btn"
        onClick={() => setOpen(!open)}
        aria-label="Toggle menu"
      >
        {open ? <X /> : <Menu />}
      </button>
      <nav className={open ? "nav-links open" : "nav-links"}>
        {links.map(([label, path]) => (
          <NavLink
            key={path}
            to={path}
            end={path === "/"}
            onClick={() => setOpen(false)}
          >
            {label}
          </NavLink>
        ))}
        <a className="nav-call" href={"tel:" + company.phones[0]}>
          <Phone size={15} /> Call us
        </a>
      </nav>
      </div>
    </header>
  );
}
