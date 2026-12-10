import React, { useEffect, useState, useMemo } from "react";
import { FolderKanban, Pencil, Plus, Trash2, X, Search, ExternalLink } from "lucide-react";
import AdminModal from "../../components/admin/AdminModal.jsx";

const emptyProject = { name: "", role: "", description: "", link: "", year: "" };

export default function MyProjectsManager() {
  const [projects, setProjects] = useState([]);
  const [memberId, setMemberId] = useState(null);
  const [form, setForm] = useState(emptyProject);
  const [editingIdx, setEditingIdx] = useState(null);
  const [open, setOpen] = useState(false);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");
  const [loadState, setLoadState] = useState("loading");
  const [search, setSearch] = useState("");

  useEffect(() => {
    loadMyProfile();
  }, []);

  async function loadMyProfile() {
    setLoadState("loading");
    try {
      const res = await fetch("/api/team/me", { credentials: "include" });
      if (!res.ok) {
        setLoadState("no-profile");
        return;
      }
      const body = await res.json();
      const member = body.data;
      setMemberId(member.id);

      const raw = Array.isArray(member.featured_projects) ? member.featured_projects : [];
      const parsed = raw.map((entry) => {
        try { return typeof entry === "object" ? entry : JSON.parse(entry); }
        catch { return { name: entry, role: "", description: "", link: "", year: "" }; }
      });
      setProjects(parsed);
      setLoadState("ready");
    } catch {
      setLoadState("no-profile");
    }
  }

  async function save(updatedProjects) {
    if (!memberId) return;
    setSaving(true);
    setError("");
    const listToSave = updatedProjects || projects;
    try {
      const payload = {
        featured_projects: listToSave.map((p) => JSON.stringify(p)),
      };
      const res = await fetch(`/api/team/${memberId}`, {
        method: "PATCH",
        credentials: "include",
        headers: { "content-type": "application/json" },
        body: JSON.stringify(payload),
      });
      const body = await res.json();
      if (!res.ok) throw new Error(body.error || "Không thể lưu.");
    } catch (e) {
      setError(e.message);
    } finally {
      setSaving(false);
    }
  }

  function openCreate() {
    setForm(emptyProject);
    setEditingIdx(null);
    setOpen(true);
  }

  function openEdit(idx) {
    setForm({ ...projects[idx] });
    setEditingIdx(idx);
    setOpen(true);
  }

  function submitForm(e) {
    e.preventDefault();
    let updated;
    if (editingIdx !== null) {
      updated = projects.map((p, i) => (i === editingIdx ? { ...form } : p));
    } else {
      updated = [...projects, { ...form }];
    }
    setProjects(updated);
    setOpen(false);
    save(updated);
  }

  function remove(idx) {
    if (!window.confirm("Xác nhận xóa dự án cá nhân này?")) return;
    const updated = projects.filter((_, i) => i !== idx);
    setProjects(updated);
    save(updated);
  }

  const update = (field) => (e) => setForm((v) => ({ ...v, [field]: e.target.value }));

  const filteredProjects = useMemo(() => {
    if (!search.trim()) return projects;
    const q = search.toLowerCase().trim();
    return projects.filter(
      (p) =>
        p.name?.toLowerCase().includes(q) ||
        p.role?.toLowerCase().includes(q) ||
        p.description?.toLowerCase().includes(q)
    );
  }, [projects, search]);

  if (loadState === "loading") {
    return <p className="admin-welcome">Đang tải thông tin hồ sơ của bạn…</p>;
  }

  if (loadState === "no-profile") {
    return (
      <div>
        <h2 className="admin-section-title">Dự án của tôi</h2>
        <div className="admin-note" style={{ marginTop: 16 }}>
          <strong>Tài khoản chưa được liên kết hồ sơ nhân viên.</strong>
          <br />
          Tài khoản này chưa gắn với một thành viên nào trong danh sách Đội ngũ. Vui lòng liên hệ Quản trị viên để được gán hồ sơ thành viên.
        </div>
      </div>
    );
  }

  return (
    <div>
      {/* ── Toolbar ── */}
      <div className="admin-toolbar">
        <div>
          <h2 className="admin-section-title">
            <FolderKanban size={22} style={{ color: "var(--admin-accent)" }} />
            Dự án của tôi ({filteredProjects.length})
          </h2>
          <p className="admin-toolbar-note">
            Các dự án tiêu biểu cá nhân bạn đã tham gia thực hiện, hiển thị trên trang Profile của bạn.
          </p>
        </div>

        <div className="admin-toolbar-right">
          <div className="admin-search">
            <Search size={15} />
            <input aria-label="Tìm dự án của tôi"
              placeholder="Tìm theo tên dự án, vai trò…"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
            {search && (
              <button
                type="button"
                className="admin-search-clear"
                onClick={() => setSearch("")}
                title="Xóa tìm kiếm"
              >
                <X size={13} />
              </button>
            )}
          </div>

          <button className="btn-primary admin-add" onClick={openCreate}>
            <Plus size={17} /> Thêm dự án
          </button>
        </div>
      </div>

      <p className="admin-note">
        <strong>Mẹo:</strong> Danh sách dự án dưới đây sẽ hiển thị công khai tại trang giới thiệu cá nhân của bạn.
        Mỗi thay đổi sẽ được cập nhật tự động khi bạn nhấn lưu.
      </p>

      {error && <p className="form-error" style={{ marginBottom: 16 }}>{error}</p>}

      {/* ── Modal Dialog with Sticky Header & Footer ── */}
      <AdminModal
        isOpen={open}
        onClose={() => setOpen(false)}
        title={editingIdx !== null ? "Chỉnh sửa dự án cá nhân" : "Thêm dự án cá nhân mới"}
        subtitle="Mô tả vai trò, thời gian và sản phẩm bạn đã tham gia đóng góp."
        onSubmit={submitForm}
        saving={saving}
        submitText={editingIdx !== null ? "Lưu thay đổi" : "Thêm dự án"}
        maxWidth={680}
      >
        <div className="admin-form-grid">
          <label className="admin-form-full">
            <span>Tên dự án <span className="required-star">*</span></span>
            <input
              required
              value={form.name}
              onChange={update("name")}
              placeholder="VD: Cổng dịch vụ trực tuyến BThander Core"
            />
          </label>

          <label>
            <span>Vai trò của bạn trong dự án</span>
            <input
              value={form.role}
              onChange={update("role")}
              placeholder="VD: Lead Backend Engineer / UI Architect"
            />
          </label>

          <label>
            <span>Năm / Giai đoạn thực hiện</span>
            <input
              value={form.year}
              onChange={update("year")}
              placeholder="VD: 2024 – 2025"
            />
          </label>

          <label className="admin-form-full">
            <span>Mô tả ngắn gọn đóng góp của bạn</span>
            <textarea
              rows={3}
              value={form.description}
              onChange={update("description")}
              placeholder="Nêu bật kết quả, công nghệ chính và nhiệm vụ bạn phụ trách…"
            />
          </label>

          <label className="admin-form-full">
            <span>Đường dẫn liên kết dự án (Tùy chọn)</span>
            <input
              value={form.link}
              onChange={update("link")}
              placeholder="https://..."
              type="url"
            />
          </label>
        </div>
      </AdminModal>

      {/* ── Project Cards Grid ── */}
      <div className="my-projects-grid">
        {filteredProjects.map((proj, idx) => (
          <div className="my-project-card" key={idx}>
            <div className="my-project-icon">
              <FolderKanban size={20} />
            </div>

            <div className="my-project-info">
              <div className="my-project-name">{proj.name || "Dự án không tên"}</div>
              {proj.role && <div className="my-project-role">{proj.role}</div>}
              {proj.year && <div style={{ fontSize: 12, color: "var(--admin-muted)", marginBottom: 4 }}>{proj.year}</div>}
              {proj.description && <div className="my-project-desc">{proj.description}</div>}
              {proj.link && (
                <a
                  href={proj.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{
                    display: "inline-flex",
                    alignItems: "center",
                    gap: 5,
                    marginTop: 8,
                    color: "var(--admin-accent)",
                    fontSize: 12.5,
                    fontWeight: 600,
                    textDecoration: "none",
                  }}
                >
                  <ExternalLink size={12} /> Xem dự án
                </a>
              )}
            </div>

            <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
              <button
                type="button"
                className="icon-btn"
                onClick={() => openEdit(idx)}
                title="Chỉnh sửa"
              >
                <Pencil size={14} />
              </button>
              <button
                type="button"
                className="icon-btn icon-danger"
                onClick={() => remove(idx)}
                title="Xóa dự án"
              >
                <Trash2 size={14} />
              </button>
            </div>
          </div>
        ))}

        {filteredProjects.length === 0 && (
          <div style={{ gridColumn: "1 / -1", textAlign: "center", padding: "48px 20px", color: "var(--admin-faint)" }}>
            <FolderKanban size={40} style={{ marginBottom: 12, opacity: 0.35 }} />
            <p style={{ fontSize: 14 }}>
              {search
                ? "Không tìm thấy dự án nào khớp với từ khóa tìm kiếm."
                : "Chưa có dự án cá nhân nào. Hãy bấm 'Thêm dự án' để bắt đầu tạo!"}
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
