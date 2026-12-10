import React from "react";
import ResponsiveImage from "../ui/ResponsiveImage.jsx";
import {
  ArrowDownRight,
  ArrowUpRight,
  CheckCircle2,
  Code2,
  Cpu,
  Gamepad2,
  Smartphone,
} from "lucide-react";

export default function Hero() {
  return (
    <header className="hero-shell">
      <div className="wrap">
        <div className="hero-two-col-grid">
          <div className="hero-left-column">
            <p className="hero-kicker">Phần mềm &amp; kỹ thuật chế tạo</p>

            <div>
              <h1 className="hero-grand-title">
                Biến ý tưởng kỹ thuật thành{" "}
                <span className="shimmer-text">sản phẩm thật.</span>
              </h1>
            </div>

            <div>
              <p className="hero-grand-lead">
                BThander phát triển hệ thống web, ứng dụng di động và game, đồng thời thiết kế bản vẽ CAD cho các dự án chế tạo máy.
              </p>
            </div>

            <div className="hero-cta-group">
                <a className="btn-primary shiny-btn" href="#contact">
                  <span className="btn-inner-text">
                    Bắt đầu dự án <ArrowUpRight size={17} />
                  </span>
                </a>
                <a className="btn-ghost shiny-ghost-btn" href="#projects">
                  Xem dự án <ArrowDownRight size={16} />
                </a>
            </div>

            <div>
              <div className="hero-trust-strip">
                <div className="trust-strip-item">
                  <CheckCircle2 size={15} className="trust-icon" />
                  <span>Mã nguồn &amp; CAD bàn giao 100%</span>
                </div>
                <div className="trust-divider" />
                <div className="trust-strip-item">
                  <CheckCircle2 size={15} className="trust-icon" />
                  <span>Chuẩn công nghiệp</span>
                </div>
                <div className="trust-divider" />
                <div className="trust-strip-item">
                  <CheckCircle2 size={15} className="trust-icon" />
                  <span>Bảo hành dài hạn</span>
                </div>
              </div>
            </div>

            <div className="hero-capability-row" aria-label="Chuyên môn">
                <a href="#web-cloud" className="capability-tag">
                  <Code2 size={14} /> <span>Web &amp; Cloud</span>
                </a>
                <a href="#mobile-apps" className="capability-tag">
                  <Smartphone size={14} /> <span>Mobile Apps</span>
                </a>
                <a href="#game-3d" className="capability-tag">
                  <Gamepad2 size={14} /> <span>Game &amp; 3D</span>
                </a>
                <a href="#engineering" className="capability-tag">
                  <Cpu size={14} /> <span>Cơ điện tử</span>
                </a>
            </div>
          </div>

          <div className="hero-right-column">
            <figure className="hero-stage-container">
              <div className="hero-showcase-stage">
                <ResponsiveImage
                  src="/images/hero-tech-lab.png"
                  sizes="(max-width: 570px) calc(100vw - 32px), (max-width: 992px) 520px, 44vw"
                  loading="eager"
                  fetchPriority="high"
                  className="hero-stage-img"
                  alt="Cánh tay robot bên cạnh mô hình thiết kế kỹ thuật số"
                />
              </div>
              <figcaption>Minh họa thiết kế và mô phỏng kỹ thuật</figcaption>
            </figure>
          </div>
        </div>
      </div>
    </header>
  );
}
