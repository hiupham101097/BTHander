import React from "react";
import { Link } from "react-router-dom";
import { ArrowUpRight, Facebook, Mail, MapPin, Pause, Play } from "lucide-react";
import BrandLogo from "../ui/BrandLogo.jsx";

export default function Footer({ motionEnabled, toggleMotion }) {
  return (
    <footer className="footer" role="contentinfo">
      <div className="wrap footer-expanded">
        <div className="footer-col footer-col-brand">
          <BrandLogo />
          <p className="footer-desc">
            Brave Trust Hander (BThander) — Kết hợp năng lực phần mềm và kỹ thuật chế tạo máy, mang đến những sản phẩm công nghệ có thể triển khai thực tế.
          </p>

        </div>

        <div className="footer-col">
          <div className="footer-col-title">Điều hướng</div>
          <ul className="footer-nav-list">
            <li><Link to="/#projects">Dự án thực tế</Link></li>
            <li><Link to="/#capabilities">Năng lực công nghệ</Link></li>
            <li><Link to="/#products">Dịch vụ kỹ thuật</Link></li>
            <li><Link to="/#team">Đội ngũ chuyên môn</Link></li>
            <li><Link to="/#free-apps">Công cụ miễn phí</Link></li>
          </ul>
        </div>

        <div className="footer-col">
          <div className="footer-col-title">Chuyên môn</div>
          <ul className="footer-nav-list">
            <li><Link to="/#web-cloud">Phần mềm quản lý &amp; Web</Link></li>
            <li><Link to="/#mobile-apps">Ứng dụng di động đa nền tảng</Link></li>
            <li><a href="/#game-3d">Game &amp; Tương tác 3D</a></li>
            <li><Link to="/#engineering">Thiết kế &amp; Chế tạo máy</Link></li>
          </ul>
        </div>

        <div className="footer-col">
          <div className="footer-col-title">Liên hệ</div>
          <div className="footer-contact-item">
            <MapPin size={15} />
            <span>558 Lê Trọng Tấn, Tân Bình, Hồ Chí Minh, Việt Nam</span>
          </div>
          <div className="footer-contact-item">
            <Mail size={15} />
            <a href="mailto:hieupham101097@gmail.com">hieupham101097@gmail.com</a>
          </div>
          <div className="footer-social-row">
            <a href="https://www.facebook.com/profile.php?id=61587912490570" target="_blank" rel="noreferrer" aria-label="Facebook" className="footer-social-btn">
              <Facebook size={17} />
            </a>
          </div>
        </div>
      </div>

      <div className="wrap footer-bottom-bar">
        <span>© {new Date().getFullYear()} BThander — Brave Trust Hander. Bảo lưu mọi quyền.</span>
        <div className="footer-bottom-links">
          <button type="button" className="footer-motion-toggle" onClick={toggleMotion}>
            {motionEnabled ? <Pause size={15} aria-hidden="true" /> : <Play size={15} aria-hidden="true" />}
            {motionEnabled ? "Dừng nền động" : "Bật nền động"}
          </button>
          <Link to="/#contact">Bắt đầu dự án <ArrowUpRight size={13} /></Link>
        </div>
      </div>
    </footer>
  );
}
