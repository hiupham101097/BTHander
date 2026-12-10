import React from "react";
import { Link } from "react-router-dom";
import ResponsiveImage from "../ui/ResponsiveImage.jsx";
import { ArrowUpRight, Gamepad2, MonitorSmartphone, Smartphone, Wrench } from "lucide-react";
import { contactLink } from "../../constants/contact.js";

const showcase = [
  {
    icon: Smartphone,
    id: "mobile-apps",
    domain: "mobile",
    title: "Ứng dụng di động đa nền tảng",
    description: "Lập trình ứng dụng iOS, Android và React Native / Flutter với trải nghiệm mượt mà, tối ưu hiệu năng 60fps và kiến trúc mở rộng linh hoạt.",
    image: "/images/mobile-development.png",
  },
  {
    icon: MonitorSmartphone,
    id: "web-cloud",
    domain: "web",
    title: "Hệ thống web và nền tảng doanh nghiệp",
    description: "Xây dựng dashboard quản trị nội bộ, web app chuyên sâu và landing page tốc độ cao, chuẩn bảo mật phân tán và tối ưu SEO bền vững.",
    image: "/images/management-website.png",
  },
  {
    icon: Gamepad2,
    id: "game-3d",
    domain: "game",
    title: "Game và trải nghiệm tương tác 3D",
    description: "Phát triển gameplay, thế giới số tương tác và các sản phẩm đồ họa kỹ thuật cao với bản sắc thiết kế độc bản và công nghệ hiện đại.",
    image: "/images/game-development.png",
  },
  {
    icon: Wrench,
    id: "engineering",
    domain: "cad",
    title: "Thiết kế bản vẽ và chế tạo máy",
    description: "Từ mô hình 3D, bản vẽ kỹ thuật chi tiết CAD/CAM đến giải pháp máy móc cơ điện tử có thể gia công, chế tạo và vận hành thực tế.",
    image: "/images/ai-machine-engineering.png",
  },
];

function CapabilityCard({ item }) {
  return (
    <article className="tech-card" id={item.id}>
      <div className="tech-card-image-wrapper">
        <ResponsiveImage src={item.image} alt="" sizes="(max-width: 640px) calc(100vw - 32px), (max-width: 1040px) 46vw, 240px" />
      </div>

      <div className="tech-card-body">
        <div className="tech-card-text">
          <h3><item.icon size={20} aria-hidden="true" /> {item.title}</h3>
          <p>{item.description}</p>
        </div>

        <div className="tech-card-footer">
          <Link to={contactLink(item.domain)} className="tech-card-action" aria-label={`Trao đổi giải pháp về ${item.title}`}>
            <span>Trao đổi giải pháp</span>
            <ArrowUpRight size={16} />
          </Link>
        </div>
      </div>
    </article>
  );
}

export default function TechShowcase() {
  return (
    <section className="section tech-showcase" id="capabilities" aria-label="Năng lực công nghệ">
      <div className="wrap">
        <div className="section-heading">
          <div>
            <h2 className="section-title">Năng lực kỹ thuật</h2>
            <p className="section-sub">
              Từ kiến trúc phần mềm đến bản vẽ cơ khí phục vụ sản xuất và lắp ráp.
            </p>
          </div>
        </div>

        <div className="tech-airy-grid">
          {showcase.map((item) => (
            <CapabilityCard key={item.id} item={item} />
          ))}
        </div>

        <div>
          <div className="ai-support-banner">
            <span>AI hỗ trợ nghiên cứu, tối ưu sáng tạo và tăng tốc quy trình kỹ thuật. BThander không cung cấp dịch vụ huấn luyện mô hình AI riêng lẻ.</span>
          </div>
        </div>
      </div>
    </section>
  );
}
