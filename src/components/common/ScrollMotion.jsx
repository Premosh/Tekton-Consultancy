import { useEffect } from "react";

const targets = ".tk-proof, .tk-manifesto, .tk-disciplines, .tk-work, .tk-statement, .page-intro, .section, .project-directory";

export default function ScrollMotion() {
  useEffect(() => {
    const elements = [...document.querySelectorAll(targets)];
    elements.forEach((element) => element.classList.add("scroll-reveal"));
    if (!("IntersectionObserver" in window)) {
      elements.forEach((element) => element.classList.add("is-visible"));
      return undefined;
    }
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: "0px 0px -7% 0px" });
    elements.forEach((element) => observer.observe(element));
    return () => observer.disconnect();
  }, []);
  return null;
}
