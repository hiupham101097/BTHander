import React from "react";
import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { ArrowDownRight, ArrowRight, ArrowUpRight, Check, Code2, Cpu, Gamepad2, Pause, Play, Smartphone } from "lucide-react";
import ResponsiveImage from "../ui/ResponsiveImage.jsx";

const capabilities = [
  { href: "#web-cloud", label: "Web & Cloud", icon: Code2 },
  { href: "#mobile-apps", label: "Ứng dụng di động", icon: Smartphone },
  { href: "#game-3d", label: "Game & 3D", icon: Gamepad2 },
  { href: "#engineering", label: "Cơ khí & CAD", icon: Cpu },
];

export default function Hero() {
  const stage = useRef(null);
  const [visible, setVisible] = useState(true);
  const [reduceMotion, setReduceMotion] = useState(
    () => window.matchMedia("(prefers-reduced-motion: reduce)").matches
  );
  const [selection, setSelection] = useState(null);
  const playing = selection ?? !reduceMotion;

  useEffect(() => {
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    const updatePreference = (event) => {
      setReduceMotion(event.matches);
      setSelection(null);
    };
    media.addEventListener("change", updatePreference);
    return () => media.removeEventListener("change", updatePreference);
  }, []);

  useEffect(() => {
    if (!("IntersectionObserver" in window)) return;
    const observer = new IntersectionObserver(([entry]) => setVisible(entry.isIntersecting));
    observer.observe(stage.current);
    return () => observer.disconnect();
  }, []);

  return (
    <header className="hero-shell">
      <div className="wrap">
        <div className="hero-two-col-grid">
          <div className="hero-left-column">
            <h1 className="hero-grand-title">
              Phần mềm và <span>thiết kế máy.</span>
            </h1>
            <p className="hero-grand-lead">
              Từ hệ thống web, ứng dụng di động và game đến bản vẽ CAD phục vụ gia công và lắp ráp.
            </p>
            <div className="hero-cta-group">
              <Link className="btn-primary hero-primary" to="/#contact">
                Trao đổi dự án <ArrowUpRight size={17} aria-hidden="true" />
              </Link>
              <Link className="btn-ghost hero-secondary" to="/#projects">
                Xem dự án <ArrowDownRight size={17} aria-hidden="true" />
              </Link>
            </div>
            <p className="hero-handover"><Check size={17} aria-hidden="true" /> Bàn giao mã nguồn, hồ sơ CAD và hỗ trợ bảo hành</p>
          </div>

          <figure
            className="hero-stage-container"
            ref={stage}
            data-motion={playing && visible ? "playing" : "paused"}
            data-motion-enabled={playing}
          >
            <div className="hero-showcase-stage">
              <ResponsiveImage
                src="/images/hero-engineering-studio.webp"
                sizes="(max-width: 780px) calc(100vw - 40px), (max-width: 1220px) 53vw, 660px"
                loading="eager"
                fetchPriority="high"
                className="hero-stage-img"
                alt="Cánh tay robot và chi tiết cơ khí trên bàn thiết kế CAD"
              />
              <div className="hero-stage-scan" aria-hidden="true" />
            </div>
            <button
              type="button"
              className="hero-motion-toggle"
              aria-label={playing ? "Tạm dừng hiệu ứng ảnh" : "Phát hiệu ứng ảnh"}
              onClick={() => setSelection(!playing)}
            >
              {playing ? <Pause size={15} aria-hidden="true" /> : <Play size={15} aria-hidden="true" />}
              {playing ? "Tạm dừng" : "Phát hiệu ứng"}
            </button>
            <figcaption>Minh họa mô phỏng và chế tạo cơ khí</figcaption>
          </figure>
        </div>

        <nav className="hero-capability-row" aria-label="Chuyên môn">
          {capabilities.map(({ href, label, icon: Icon }) => (
              <Link key={href} to={`/${href}`} className="capability-tag">
              <Icon size={19} aria-hidden="true" /> <span>{label}</span> <ArrowRight size={15} className="capability-arrow" aria-hidden="true" />
              </Link>
          ))}
        </nav>
      </div>
    </header>
  );
}
