import React from "react";
import { ArrowUpRight, Facebook, Mail, MapPin } from "lucide-react";
import BrandLogo from "../ui/BrandLogo.jsx";

export default function Footer() {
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
            <li><a href="/#projects">Dự án thực tế</a></li>
            <li><a href="/#capabilities">Năng lực công nghệ</a></li>
            <li><a href="/#products">Dịch vụ kỹ thuật</a></li>
            <li><a href="/#team">Đội ngũ chuyên môn</a></li>
            <li><a href="/#free-apps">Công cụ miễn phí</a></li>
          </ul>
        </div>

        <div className="footer-col">
          <div className="footer-col-title">Chuyên môn</div>
          <ul className="footer-nav-list">
            <li><a href="/#web-cloud">Phần mềm quản lý &amp; Web</a></li>
            <li><a href="/#mobile-apps">Ứng dụng di động đa nền tảng</a></li>
            <li><a href="/#game-3d">Game &amp; Tương tác 3D</a></li>
            <li><a href="/#engineering">Thiết kế &amp; Chế tạo máy</a></li>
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
          <a href="/#contact">Bắt đầu dự án <ArrowUpRight size={13} /></a>
        </div>
      </div>
    </footer>
  );
}
