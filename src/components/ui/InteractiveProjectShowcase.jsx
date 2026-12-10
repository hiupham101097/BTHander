import React, { useId, useRef, useState } from "react";
import { ArrowUpRight, ChevronLeft, ChevronRight, ImageOff, Maximize2, X } from "lucide-react";

function ProjectScreenImage({ src, label }) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return <span className="project-screen-empty"><ImageOff size={24} /> Không tải được ảnh này</span>;
  }

  return <img src={src} alt={label} loading="lazy" decoding="async" onError={() => setFailed(true)} />;
}

export default function InteractiveProjectShowcase({ project }) {
  const [activeIndex, setActiveIndex] = useState(0);
  const lightbox = useRef(null);
  const captionId = useId();
  const gallery = (project.gallery || []).filter((item) => item?.image_url);
  const screens = gallery.length > 0
    ? gallery
    : project.cover_image ? [{ label: "Ảnh bìa dự án", image_url: project.cover_image }] : [];
  const current = Math.min(activeIndex, screens.length - 1);
  const active = screens[current];
  if (!active) return null;

  const label = active.label || `Hình ${current + 1}`;
  const go = (offset) => setActiveIndex((current + screens.length + offset) % screens.length);
  const open = () => lightbox.current?.showModal();

  return (
    <section className="section project-media-section" aria-label="Hình ảnh dự án">
      <div className="wrap">
        <h2 className="section-title">Hình ảnh dự án</h2>
        <div className="project-media-layout">
          <div className="project-screen-frame">
            <ProjectScreenImage key={active.image_url} src={active.image_url} label={label} />
          </div>

          <div className="project-media-info">
            <h3>{label}</h3>
            {active.desc && <p>{active.desc}</p>}
            {screens.length > 1 && (
              <div className="project-media-nav">
                <button type="button" onClick={() => go(-1)} aria-label="Hình trước"><ChevronLeft size={20} /></button>
                <span role="status">{current + 1} / {screens.length}</span>
                <button type="button" onClick={() => go(1)} aria-label="Hình tiếp theo"><ChevronRight size={20} /></button>
              </div>
            )}
            <div className="project-media-actions">
              <button type="button" className="btn-ghost" onClick={open} aria-label={`Phóng to ${label}`}>
                <Maximize2 size={16} aria-hidden="true" /> Phóng to ảnh
              </button>
              <a href="/#contact" className="btn-ghost">Trao đổi về dự án <ArrowUpRight size={16} /></a>
            </div>
          </div>
        </div>
      </div>

      <dialog className="project-media-dialog" ref={lightbox} aria-labelledby={captionId}>
        <form method="dialog">
          <button type="submit" aria-label="Đóng ảnh phóng to"><X size={20} /></button>
        </form>
        <ProjectScreenImage key={active.image_url} src={active.image_url} label={label} />
        <p id={captionId}>{label}</p>
      </dialog>
    </section>
  );
}
