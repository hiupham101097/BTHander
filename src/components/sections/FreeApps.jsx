import React, { useState } from "react";
import { ArrowUpRight, Download, LayoutGrid, Sparkles } from "lucide-react";
import ApiListState from "../ui/ApiListState.jsx";
import useApiList from "../../hooks/useApiList.js";

function AppCard({ app }) {
  const Icon = app.icon || Sparkles;
  const [failedImage, setFailedImage] = useState(null);

  return (
    <div className="app-card-cell">
      <article
        className="free-app-card spotlight-card"
      >
        <div className="free-app-top-row">
          <div className="free-app-icon-wrapper">
            {app.image_url && app.image_url !== failedImage ? (
              <img src={app.image_url} alt="" loading="lazy" onError={() => setFailedImage(app.image_url)} />
            ) : (
              <Icon size={22} aria-hidden="true" />
            )}
          </div>
          <span className="free-app-status-pill">
            <span className="pill-pulse-dot" /> MIỄN PHÍ
          </span>
        </div>

        <div className="free-app-info-body">
          <h3>{app.name}</h3>
          <p>{app.description || app.desc}</p>
          {app.specifications?.length > 0 && (
            <div className="free-app-chip-row">
              {app.specifications.slice(0, 3).map((item) => (
                <span key={item} className="app-spec-chip">
                  {item}
                </span>
              ))}
            </div>
          )}
        </div>

        <div className="free-app-bottom-bar">
          <span className="free-app-license-note">
            <Download size={14} /> Trực tuyến / Không tính phí
          </span>
          <a
            href={app.app_url || "#contact"}
            target={app.app_url ? "_blank" : undefined}
            rel={app.app_url ? "noreferrer" : undefined}
            className="free-app-action-link"
            aria-label={app.app_url ? `Trải nghiệm ${app.name}` : `Liên hệ về ${app.name}`}
          >
            <span>{app.app_url ? "Sử dụng ngay" : "Hỏi về ứng dụng"}</span>
            <ArrowUpRight size={16} />
          </a>
        </div>
      </article>
    </div>
  );
}

export default function FreeApps() {
  const { data: products, state, retry } = useApiList("/api/products");
  const apps = products.filter((item) => item.product_type === "trial");

  return (
    <section className="section free-apps-section" id="free-apps" aria-label="Ứng dụng miễn phí">
      <div className="wrap">
        <div className="free-apps-spacious-head">
          <div>
            <div>
              <h2 className="section-title">Ứng dụng và tiện ích miễn phí</h2>
              <p className="section-sub">
                Các giải pháp phần mềm và công cụ thực nghiệm được xây dựng từ nhu cầu tối ưu hóa công việc kỹ thuật hằng ngày.
              </p>
            </div>
          </div>

          {state === "ready" && apps.length > 0 && (
            <div className="free-apps-counter-badge">
              <LayoutGrid size={18} />
              <div>
                <strong>{apps.length}</strong>
                <span>TIỆN ÍCH</span>
              </div>
            </div>
          )}
        </div>

        <ApiListState
          state={state}
          retry={retry}
          subject="danh sách tiện ích"
          empty="Chưa có tiện ích công khai."
          hasItems={apps.length > 0}
        />
        {state === "ready" && apps.length > 0 && (
          <div className="free-apps-spacious-grid">
            {apps.map((app) => <AppCard key={app.id} app={app} />)}
          </div>
        )}
      </div>
    </section>
  );
}
