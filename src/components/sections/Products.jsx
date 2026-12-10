import React from "react";
import { Link } from "react-router-dom";
import ResponsiveImage from "../ui/ResponsiveImage.jsx";
import { ArrowRight, ArrowUpRight, Check } from "lucide-react";
import { SALE_PRODUCTS } from "../../constants/data.js";
import { contactLink } from "../../constants/contact.js";

const serviceVisuals = [
  "/images/service-freelance-software.png",
  "/images/service-machine-cad.png",
  "/images/service-technical-consulting.png",
];
const serviceDomains = ["web", "cad", "consulting"];

function ServiceCard({ p, i }) {

  return (
    <div key={p.name} className="service-card-cell">
      <article
        className="prod-card spotlight-card"
      >
        <div className="service-visual-box">
          <ResponsiveImage src={serviceVisuals[i]} alt={`Minh họa ${p.name}`} />
          <div className="service-visual-overlay" />
          <div className="prod-icon-box">
            <p.icon size={22} />
          </div>
        </div>

        <div className="service-card-content">
          <h3 className="prod-name">{p.name}</h3>
          <p className="prod-desc">{p.desc}</p>

          <div className="prod-specs-title">Hạng mục bàn giao</div>
          <ul className="prod-specs">
            {p.specs.map((s) => (
              <li key={s}>
                <span className="check-box">
                  <Check size={13} />
                </span>
                <span>{s}</span>
              </li>
            ))}
          </ul>

          <div className="prod-footer">
            <div className="prod-price-box">
              <small>Chi phí</small>
              <span className="prod-price">{p.price}</span>
            </div>
            <Link className="prod-link" to={contactLink(serviceDomains[i])} aria-label={`Trao đổi về ${p.name}`}>
              <span>Trao đổi</span>
              <ArrowRight size={16} />
            </Link>
          </div>
        </div>
      </article>
    </div>
  );
}

export default function Products() {
  return (
    <section className="section services-section" id="products" aria-label="Dịch vụ kỹ thuật">
      <div className="wrap">
        <div className="services-heading-spacious">
          <div>
            <h2 className="section-title">Dịch vụ kỹ thuật</h2>
          </div>
          <div>
            <div className="services-side-copy">
              <p>
                Từ phần mềm ứng dụng đến thiết kế cơ khí chính xác, chúng tôi tham gia với phạm vi rành mạch, bảo mật và kết quả thực thi được ngay.
              </p>
              <Link to={contactLink()} className="services-cta-link">
                <span>Nhận phân tích &amp; báo giá</span>
                <ArrowUpRight size={16} />
              </Link>
            </div>
          </div>
        </div>

        <div className="services-spacious-grid">
          {SALE_PRODUCTS.map((p, i) => (
            <ServiceCard key={p.name} p={p} i={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
