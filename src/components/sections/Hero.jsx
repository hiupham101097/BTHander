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

export default function Hero({ playing, toggleMotion }) {
  const hero = useRef(null);
  const [visible, setVisible] = useState(true);
  const motion = playing && visible ? "playing" : "paused";

  useEffect(() => {
    if (!("IntersectionObserver" in window)) return;
    const observer = new IntersectionObserver(([entry]) => setVisible(entry.isIntersecting));
    observer.observe(hero.current);
    return () => observer.disconnect();
  }, []);

  return (
    <header className="hero-shell" ref={hero} data-motion={motion}>
      <div className="wrap">
        <div className="hero-two-col-grid">
          <div className="hero-left-column">
            <div className="hero-panel-grid" aria-hidden="true">
              <div className="circuit-track hero-track-panel"><span /></div>
            </div>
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
            data-motion={motion}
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
            <div className="hero-visual-actions">
              <button
                type="button"
                className="hero-motion-toggle"
                aria-label={playing ? "Tạm dừng chuyển động của nền và ảnh" : "Phát chuyển động của nền và ảnh"}
                onClick={toggleMotion}
              >
                {playing ? <Pause size={15} aria-hidden="true" /> : <Play size={15} aria-hidden="true" />}
                {playing ? "Dừng hiệu ứng" : "Phát hiệu ứng"}
              </button>
            </div>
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
