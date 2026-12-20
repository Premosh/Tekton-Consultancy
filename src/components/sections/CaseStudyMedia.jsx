import { useRef, useState } from "react";
import { ChevronLeft, ChevronRight, X } from "lucide-react";

export default function CaseStudyMedia({ project }) {
  const dialog = useRef(null);
  const [selection, setSelection] = useState(null);
  const items = selection?.type === "drawings" ? project.drawings || [] : project.gallery || [];
  const current = selection ? items[selection.index] : null;

  function open(type, index) {
    setSelection({ type, index });
    dialog.current.showModal();
  }
  function move(direction) {
    if (items.length > 1) setSelection((value) => ({ ...value, index: (value.index + direction + items.length) % items.length }));
  }
  return (
    <>
      {project.drawings?.length > 0 && <section className="case-media-section">
        <p className="eyebrow">Drawings</p><h2>Concept sketches</h2>
        <p className="case-media-note">Illustrative studies showing the format of a plan and elevation. These drawings are not to scale.</p>
        <div className="case-drawings">{project.drawings.map((drawing, index) => <button type="button" key={drawing.src} onClick={() => open("drawings", index)} aria-label={`Enlarge ${drawing.title}`}>
          <img src={drawing.src} alt="" loading="lazy" /><span>{drawing.title}</span>
        </button>)}</div>
      </section>}
      {project.gallery?.length > 0 && <section className="case-media-section">
        <p className="eyebrow">Photography</p><h2>Project gallery</h2>
        <p className="case-media-note">Representative photographs for this sample case study. Select an image to enlarge it.</p>
        <div className="case-gallery">{project.gallery.map((image, index) => <button type="button" key={image.src} onClick={() => open("gallery", index)} aria-label={`Enlarge ${image.caption}`}>
          <img src={image.src} alt="" loading="lazy" /><span>{image.caption}</span>
        </button>)}</div>
      </section>}
      {project.video && <section className="case-media-section">
        <p className="eyebrow">Film</p><h2>{project.video.title}</h2>
        <p className="case-media-note">{project.video.description}</p>
        <video className="case-video" controls playsInline preload="metadata" poster={project.gallery?.[0]?.src} src={project.video.src}>
          Your browser does not support video playback.
        </video>
      </section>}
      <dialog ref={dialog} className="case-lightbox" onClose={() => setSelection(null)} onClick={(event) => { if (event.target === dialog.current) dialog.current.close(); }} onKeyDown={(event) => {
        if (event.key === "ArrowLeft") { event.preventDefault(); move(-1); }
        if (event.key === "ArrowRight") { event.preventDefault(); move(1); }
      }} aria-label="Project image viewer">
        <button className="case-lightbox-close" type="button" aria-label="Close image viewer" onClick={() => dialog.current.close()}><X /></button>
        {current && <><img src={current.src} alt={current.caption || current.title} /><div className="case-lightbox-controls">
          <button type="button" aria-label="Previous image" onClick={() => move(-1)}><ChevronLeft /></button>
          <span>{current.caption || current.title} · {selection.index + 1} / {items.length}</span>
          <button type="button" aria-label="Next image" onClick={() => move(1)}><ChevronRight /></button>
        </div></>}
      </dialog>
    </>
  );
}
