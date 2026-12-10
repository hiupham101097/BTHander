import React, { useState } from "react";
import { ArrowUpRight, BookOpen } from "lucide-react";
import { Link } from "react-router-dom";
import useApiList from "../../hooks/useApiList.js";
import ApiListState from "../ui/ApiListState.jsx";

function getInitials(name = "") {
  if (!name) return "BT";
  const parts = name.trim().split(/\s+/);
  if (parts.length === 1) {
    return parts[0].slice(0, 2).toUpperCase();
  }
  return parts.slice(-2).map((part) => part[0]).join("").toUpperCase();
}

function parseSkills(skills) {
  if (Array.isArray(skills)) return skills;
  if (typeof skills === "string") {
    try {
      const parsed = JSON.parse(skills);
      if (Array.isArray(parsed)) return parsed;
    } catch { /* legacy */ }
    return skills.split(",").map((s) => s.trim()).filter(Boolean);
  }
  return [];
}

function formatMemberName(name = "") {
  if (!name) return "Thành viên BThander";
  if (name.trim().toLowerCase() === "admin") return "Ban Quản Trị";
  return name;
}

function getFallbackSkills(title = "") {
  const t = title.toLowerCase();
  if (t.includes("thiết kế") || t.includes("ui") || t.includes("ux") || t.includes("designer")) {
    return ["UI/UX Design", "Figma", "Design Systems"];
  }
  if (t.includes("phần mềm") || t.includes("kỹ sư") || t.includes("developer") || t.includes("engineer")) {
    return ["React & Node.js", "Full-stack", "Cloud Architecture"];
  }
  if (t.includes("cơ khí") || t.includes("cad") || t.includes("máy")) {
    return ["SolidWorks / CAD", "Cơ điện tử", "Chế tạo máy"];
  }
  return ["Giải pháp số", "Tối ưu vận hành", "Nghiên cứu & Triển khai"];
}

function TeamCard({ member }) {
  const [failedAvatar, setFailedAvatar] = useState(null);
  const displayName = formatMemberName(member.name);
  const initials = getInitials(displayName);
  const parsedSkills = parseSkills(member.skills);
  const skills = parsedSkills.length > 0 ? parsedSkills.slice(0, 3) : getFallbackSkills(member.title);
  const articleCount = Array.isArray(member.articles) ? member.articles.length : 0;

  return (
    <div className="team-card-cell">
      <Link
        className="team-card spotlight-card"
        to={`/team/${member.id}`}
        aria-label={`Xem hồ sơ của ${displayName}`}
      >
        <div className="team-card-topbar">
          <span className="team-open-arrow">
            <ArrowUpRight size={18} />
          </span>
        </div>

        <div className="team-profile-header">
          <div className="team-avatar-box">
            {member.avatar_url && member.avatar_url !== failedAvatar ? (
              <img src={member.avatar_url} alt="" loading="lazy" width="52" height="52" onError={() => setFailedAvatar(member.avatar_url)} />
            ) : (
              <span className="team-avatar-initials" aria-hidden="true">{initials}</span>
            )}
          </div>
          <div className="team-id-group">
            <h3 className="team-name">{displayName}</h3>
            <p className="team-role">{member.title || "Kỹ sư chuyên trách"}</p>
          </div>
        </div>

        <p className="team-bio">
          {member.bio || member.profile_intro || "Tham gia trực tiếp vào quá trình thiết kế kiến trúc và đảm bảo tiến độ bàn giao dự án."}
        </p>

        <div className="team-card-footer">
          <div className="team-skills-list">
            {skills.map((skill) => (
              <span key={skill} className="team-skill-chip">
                {skill}
              </span>
            ))}
          </div>

          {articleCount > 0 && (
            <div className="team-articles-badge">
              <BookOpen size={13} />
              <span>{articleCount} bài viết chuyên môn</span>
            </div>
          )}
        </div>
      </Link>
    </div>
  );
}

export default function Team() {
  const { data: members, state, retry } = useApiList("/api/team");

  return (
    <section className="section team-section" id="team" aria-label="Đội ngũ chuyên môn">
      <div className="wrap team-wrap">
        <div className="team-heading-spacious">
          <div>
            <div>
              <h2 className="team-title">Đội ngũ BThander</h2>
            </div>
          </div>
          <div>
            <div className="team-heading-side">
              <p className="team-intro">
                Đội ngũ đa ngành kết hợp chặt chẽ giữa lập trình phần mềm hiện đại và kỹ thuật chế tạo cơ khí chính xác, cùng hướng đến giá trị thực thi bền vững.
              </p>
              <div className="team-status-banner">
                <span className="team-pulse-dot" />
                <span>Đội ngũ sẵn sàng đồng hành cùng dự án của bạn</span>
              </div>
            </div>
          </div>
        </div>

        <ApiListState
          state={state}
          retry={retry}
          subject="danh sách thành viên"
          empty="Chưa có hồ sơ thành viên công khai."
          hasItems={members.length > 0}
        />
        {state === "ready" && members.length > 0 && (
          <div className="team-spacious-grid">
            {members.map((member) => (
              <TeamCard key={member.id} member={member} />
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
