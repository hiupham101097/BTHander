import React, { useState } from "react";
import { ArrowUpRight, Check, Code2, Layers3, Sparkles } from "lucide-react";
import { useAuth } from "../../context/AuthContext.jsx";
import { Link } from "react-router-dom";
import { apiRequest } from "../../lib/api.js";
import ApiListState from "../ui/ApiListState.jsx";
import useApiList from "../../hooks/useApiList.js";

function ProjectCard({ project, index, user, interested, pending, markInterest }) {
  const [failedImage, setFailedImage] = useState(null);
  const visual = project.cover_image || project.gallery?.[0]?.image_url;
  const hasImage = Boolean(visual && visual !== failedImage);
  const projectUrl = `/projects/${project.id}`;

  return (
    <div className="project-card-cell">
      <article className="core-project-card spotlight-card">

        <div className="project-cover-box">
          {hasImage ? (
            <img
              loading="lazy"
              decoding="async"
              src={visual}
              alt={`Ảnh bìa dự án ${project.name}`}
              onError={() => setFailedImage(visual)}
            />
          ) : (
            <div className="project-cover-empty">
              <Layers3 size={34} />
              <span>{visual ? "Không tải được ảnh bìa" : "Chưa có ảnh bìa"}</span>
            </div>
          )}
          {hasImage && <div className="project-cover-overlay" />}
          <div className="project-tech-badge">
            <Sparkles size={13} />
            <span>CASE STUDY</span>
          </div>
          <Link
            className="project-open-btn"
            to={projectUrl}
            onClick={(e) => e.stopPropagation()}
            aria-label={`Xem chi tiết ${project.name}`}
          >
            <ArrowUpRight size={18} />
          </Link>
        </div>

        <div className="project-card-body">
          <div className="project-card-title-row">
            <h3>{project.name}</h3>
            <span className="project-index-num">{"#" + String(index + 1).padStart(2, "0")}</span>
          </div>

          <div className="project-languages-list">
            <Code2 size={14} />
            <span>{(project.languages || []).join(" • ")}</span>
          </div>

          {project.description && (
            <p className="project-description-text">{project.description}</p>
          )}

          <div className="project-meta-grid">
            <div className="meta-box">
              <small>HẠNG MỤC TRIỂN KHAI</small>
              <strong>{Object.keys(project.configuration || {}).length} hạng mục</strong>
            </div>
            <div className="meta-box">
              <small>MÔ HÌNH</small>
              <strong>{project.configuration?.["Loại"] || "BThander Labs"}</strong>
            </div>
          </div>

          <div className="project-actions-row">
            <Link
              className="proj-view-link"
              to={projectUrl}
              onClick={(e) => e.stopPropagation()}
            >
              <span>Khám phá case study</span>
              <ArrowUpRight size={15} />
            </Link>

            {user ? (
              <button
                className="project-interest-btn"
                disabled={pending !== null || interested.includes(project.id)}
                aria-busy={pending === project.id}
                onClick={(e) => {
                  e.stopPropagation();
                  markInterest(project.id);
                }}
              >
                {interested.includes(project.id) ? (
                  <>
                    <Check size={14} /> Đã quan tâm
                  </>
                ) : pending === project.id ? (
                  "Đang lưu…"
                ) : (
                  "Quan tâm"
                )}
              </button>
            ) : (
              <Link
                className="project-interest-btn"
                to="/login"
                onClick={(e) => e.stopPropagation()}
              >
                Quan tâm
              </Link>
            )}
          </div>
        </div>
      </article>
    </div>
  );
}

export default function Projects() {
  const { data: apiProjects, state, retry } = useApiList("/api/projects?view=summary");
  const [interested, setInterested] = useState([]);
  const [pending, setPending] = useState(null);
  const [actionError, setActionError] = useState("");
  const { user } = useAuth();

  const filteredApi = (apiProjects || []).filter(
    (project) => !project.name?.toLocaleLowerCase("vi").includes("ứng dụng miễn phí")
  );

  const markInterest = async (id) => {
    if (pending !== null) return;
    setPending(id);
    setActionError("");
    try {
      await apiRequest(`/api/projects/${id}/interest`, { method: "POST" });
      setInterested((items) => [...items, id]);
    } catch (error) {
      setActionError(error.message);
    } finally {
      setPending(null);
    }
  };

  return (
    <section className="section projects-section" id="projects" aria-label="Dự án thực tế">
      <div className="wrap">
        <div className="section-heading">
          <div>
            <h2 className="section-title">Dự án đã thực hiện</h2>
            <p className="section-sub">
              Mỗi dự án được thiết kế bài bản, kiểm chứng thực nghiệm và bàn giao với kiến trúc chuẩn chỉ và phạm vi rõ ràng.
            </p>
          </div>
        </div>

        {actionError && (
          <p className="api-state api-state-error" role="alert">
            {actionError}
          </p>
        )}

        <ApiListState
          state={state}
          retry={retry}
          subject="danh sách dự án"
          empty="Chưa có dự án công khai."
          hasItems={filteredApi.length > 0}
        />
        {state === "ready" && filteredApi.length > 0 && (
          <div className="projects-spacious-grid">
            {filteredApi.map((project, index) => (
              <ProjectCard
                key={project.id}
                project={project}
                index={index}
                user={user}
                interested={interested}
                pending={pending}
                markInterest={markInterest}
              />
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
