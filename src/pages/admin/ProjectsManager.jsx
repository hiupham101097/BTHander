import React, { useEffect, useState, useMemo } from "react";
import {
  FolderKanban,
  Pencil,
  Plus,
  Trash2,
  X,
  Image as ImageIcon,
  ArrowUp,
  ArrowDown,
  Smartphone,
  Globe,
  Search,
  Layers,
  Code2,
} from "lucide-react";
import ImageUpload from "../../components/ui/ImageUpload.jsx";
import AdminModal from "../../components/admin/AdminModal.jsx";
import AdminBlockEditor, {
  stringToBlocks,
  blocksToString,
  makeText,
} from "../../components/admin/AdminBlockEditor.jsx";
import PriceInput from "../../components/admin/PriceInput.jsx";

/* ── Screen Editor Card for Interactive Showcase ── */
function ScreenEditorCard({ item, index, total, category, onChange, onMove, onRemove, galleryUploading, onUploadingChange }) {
  const isMobile = category === "mobile";

  return (
    <div className="screen-card-box">
      <div className="screen-card-header">
        <div className="screen-card-badge">
          <span className="screen-badge-num">0{index + 1}</span>
          <strong style={{ fontSize: 14 }}>{item.label ? item.label : `Màn hình 0${index + 1}`}</strong>
        </div>
        <div className="screen-card-actions">
          <button
            type="button"
            className="icon-btn"
            disabled={galleryUploading || index === 0}
            onClick={() => onMove(-1)}
            title="Di chuyển lên trên"
          >
            <ArrowUp size={14} />
          </button>
          <button
            type="button"
            className="icon-btn"
            disabled={galleryUploading || index === total - 1}
            onClick={() => onMove(1)}
            title="Di chuyển xuống dưới"
          >
            <ArrowDown size={14} />
          </button>
          <button
            type="button"
            className="icon-btn icon-danger"
            disabled={galleryUploading}
            onClick={onRemove}
            title="Xóa màn hình này"
          >
            <Trash2 size={14} />
          </button>
        </div>
      </div>

      <div className="screen-card-grid">
        <div className="screen-card-inputs">
          <label className="admin-field-label">
            Tên màn hình (Hiển thị tab điều hướng & tiêu đề)
            <input
              type="text"
              value={item.label}
              onChange={(e) => onChange("label", e.target.value)}
              placeholder="VD: Màn hình chính / Bảng điều khiển tài chính"
              required
            />
          </label>

          <label className="admin-field-label">
            Mô tả chi tiết tính năng màn hình
            <textarea
              rows={3}
              value={item.desc}
              onChange={(e) => onChange("desc", e.target.value)}
              placeholder="VD: Giao diện trực quan, tối ưu trải nghiệm chạm vuốt 60fps trên di động..."
            />
          </label>

          <div className="block-image-fields">
            <ImageUpload
              value={item.image_url}
              onChange={(url) => onChange("image_url", url)}
              onUploadingChange={onUploadingChange}
              disabled={galleryUploading}
              label="Tải ảnh màn hình"
              showPreview={false}
            />
            <label>
              Liên kết ảnh màn hình
              <input type="text" value={item.image_url} disabled={galleryUploading} onChange={(e) => onChange("image_url", e.target.value)} />
            </label>
          </div>
        </div>

        <div className="screen-card-preview-col">
          <span className="preview-label">Khung {isMobile ? "Smartphone" : "Browser"}:</span>
          <div className={`admin-screen-mockup ${isMobile ? "mockup-mobile" : "mockup-web"}`}>
            {item.image_url ? (
              <img src={item.image_url} alt={item.label || "Preview"} className="admin-mockup-img" />
            ) : (
              <div className="admin-mockup-placeholder">
                <ImageIcon size={22} style={{ opacity: 0.4 }} />
                <span>Chưa có ảnh</span>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

const createConfigItem = () => ({ key: "", value: "" });
const createGalleryItem = () => ({ label: "", image_url: "", desc: "" });
const createRoadmapItem = () => ({ phase: "", title: "", desc: "", status: "upcoming" });

const createDefaultForm = () => ({
  name: "",
  category: "web",
  cover_image: "",
  description: "",
  detail_tag: "",
  full_description: [makeText()],
  languages: "",
  configuration: [createConfigItem()],
  gallery: [],
  roadmap: [],
  price: "0",
  currency: "VND",
});

export default function ProjectsManager() {
  const [projects, setProjects] = useState([]);
  const [galleryUploading, setGalleryUploading] = useState(false);
  const [form, setForm] = useState(createDefaultForm);
  const [editingId, setEditingId] = useState(null);
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [error, setError] = useState("");
  const [saving, setSaving] = useState(false);
  const [search, setSearch] = useState("");
  const [filterCategory, setFilterCategory] = useState("all");

  const loadProjects = async () => {
    try {
      const response = await fetch("/api/projects", { credentials: "include" });
      const body = await response.json();
      if (!response.ok) throw new Error(body.error);
      setProjects(body.data || []);
    } catch {
      setError("Không tải được danh sách dự án.");
    }
  };

  useEffect(() => { loadProjects(); }, []);

  const handleFieldChange = (field) => (event) => setForm((v) => ({ ...v, [field]: event.target.value }));

  const handleItemChange = (listName, index, field) => (event) => {
    const { value } = event.target;
    setForm((v) => ({
      ...v,
      [listName]: v[listName].map((item, i) => (i === index ? { ...item, [field]: value } : item)),
    }));
  };

  const addItem = (listName, createItem) => setForm((v) => ({ ...v, [listName]: [...v[listName], createItem()] }));
  const removeItem = (listName, index) => setForm((v) => ({ ...v, [listName]: v[listName].filter((_, i) => i !== index) }));

  const moveItem = (listName, index, direction) => {
    const targetIdx = index + direction;
    if (targetIdx < 0 || targetIdx >= form[listName].length) return;
    const list = [...form[listName]];
    const temp = list[index];
    list[index] = list[targetIdx];
    list[targetIdx] = temp;
    setForm((v) => ({ ...v, [listName]: list }));
  };

  const handleItemDirectChange = (listName, index, field, value) => {
    setForm((v) => ({
      ...v,
      [listName]: v[listName].map((item, i) => (i === index ? { ...item, [field]: value } : item)),
    }));
  };

  const openCreateForm = () => {
    setForm(createDefaultForm());
    setEditingId(null);
    setError("");
    setIsFormOpen(true);
  };

  const closeForm = () => {
    setIsFormOpen(false);
    setError("");
  };

  const openEditForm = (project) => {
    setForm({
      name: project.name || "",
      category: project.category || "web",
      cover_image: project.cover_image || "",
      description: project.description || "",
      detail_tag: project.detail_tag || "",
      full_description: stringToBlocks(project.full_description),
      languages: (project.languages || []).join(", "),
      configuration: Object.entries(project.configuration || {}).map(([key, value]) => ({ key, value: String(value) })),
      gallery: (project.gallery || []).map((item) => ({
        label: item.label || "",
        image_url: item.image_url || "",
        desc: item.desc || "",
      })),
      roadmap: project.roadmap || [],
      price: String(project.price || 0),
      currency: project.currency || "VND",
    });
    setEditingId(project.id);
    setError("");
    setIsFormOpen(true);
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    const gallery = form.gallery
      .filter((item) => (item.image_url && item.image_url.trim()) || (item.label && item.label.trim()) || (item.desc && item.desc.trim()))
      .map((item, idx) => ({
        label: (item.label || "").trim() || `Màn hình 0${idx + 1}`,
        image_url: (item.image_url || "").trim(),
        desc: (item.desc || "").trim(),
      }));
    const roadmap = form.roadmap.filter((item) => item.phase || item.title || item.desc);
    if (roadmap.some((item) => !item.phase || !item.title || !item.desc)) {
      setError("Mỗi bước lộ trình cần điền đủ thông tin (Giai đoạn, Tiêu đề, Mô tả).");
      return;
    }

    const payload = {
      ...form,
      cover_image: form.cover_image?.trim() || null,
      full_description: blocksToString(form.full_description),
      languages: form.languages.split(",").map((language) => language.trim()).filter(Boolean),
      configuration: Object.fromEntries(form.configuration.filter((item) => item.key.trim()).map((item) => [item.key.trim(), item.value])),
      gallery,
      roadmap,
      price: Number(form.price),
      currency: form.currency.trim().toUpperCase(),
    };

    const url = editingId ? `/api/projects/${editingId}` : "/api/projects";
    const method = editingId ? "PATCH" : "POST";

    setSaving(true);
    try {
      const response = await fetch(url, { method, credentials: "include", headers: { "Content-Type": "application/json" }, body: JSON.stringify(payload) });
      const body = await response.json();
      if (!response.ok) throw new Error(body.error || body.errors?.[0] || "Không thể lưu dự án.");
      closeForm();
      await loadProjects();
    } catch (submitError) {
      setError(submitError.message || "Không thể lưu dự án.");
    } finally {
      setSaving(false);
    }
  };

  const deleteProject = async (id) => {
    if (!window.confirm("Xác nhận xóa dự án này khỏi hệ thống?")) return;
    await fetch(`/api/projects/${id}`, { method: "DELETE", credentials: "include" });
    loadProjects();
  };

  const filteredProjects = useMemo(() => {
    return projects.filter((project) => {
      const matchCategory = filterCategory === "all" || project.category === filterCategory;
      const q = search.toLowerCase().trim();
      const matchSearch =
        !q ||
        project.name?.toLowerCase().includes(q) ||
        project.description?.toLowerCase().includes(q) ||
        (project.languages || []).some((l) => l.toLowerCase().includes(q));
      return matchCategory && matchSearch;
    });
  }, [projects, search, filterCategory]);

  return (
    <div>
      {/* ── Toolbar ── */}
      <div className="admin-toolbar">
        <div>
          <h2 className="admin-section-title">
            <FolderKanban size={22} style={{ color: "var(--admin-accent)" }} />
            Quản lý dự án ({filteredProjects.length})
          </h2>
          <p className="admin-toolbar-note">
            Cấu hình các sản phẩm công nghệ, ứng dụng mobile và giải pháp phần mềm hiển thị trên trang chủ.
          </p>
        </div>

        <div className="admin-toolbar-right">
          {/* Search */}
          <div className="admin-search">
            <Search size={15} />
            <input aria-label="Tìm dự án"
              placeholder="Tìm dự án…"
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

          {/* Filter category */}
          <select
            className="admin-select"
            value={filterCategory}
            onChange={(e) => setFilterCategory(e.target.value)}
          >
            <option value="all">Tất cả loại dự án</option>
            <option value="web">Website & Web App</option>
            <option value="mobile">Mobile App</option>
            <option value="software">Phần mềm hệ thống</option>
          </select>

          <button type="button" className="btn-primary admin-add" onClick={openCreateForm}>
            <Plus size={17} /> Thêm dự án mới
          </button>
        </div>
      </div>

      {error && !isFormOpen && <p className="form-error" style={{ marginBottom: 16 }}>{error}</p>}

      {/* ── Modal Dialog with Sticky Header & Footer ── */}
      <AdminModal
        isOpen={isFormOpen}
        onClose={closeForm}
        title={editingId ? "Chỉnh sửa thông tin dự án" : "Tạo dự án mới"}
        subtitle="Điền thông tin giới thiệu, trải nghiệm màn hình và cấu hình kỹ thuật cho dự án."
        onSubmit={handleSubmit}
        saving={saving}
        submitText={editingId ? "Lưu thay đổi" : "Tạo dự án"}
        maxWidth={940}
      >
        {error && <p className="form-error" style={{ marginBottom: 18 }}>{error}</p>}

        <div className="admin-form-grid">
          <label>
            <span>Tên dự án <span className="required-star">*</span></span>
            <input
              required
              value={form.name}
              onChange={handleFieldChange("name")}
              placeholder="VD: Cổng thanh toán BThander Pay"
            />
          </label>

          <label>
            <span>Loại dự án <span className="required-star">*</span></span>
            <select required value={form.category} onChange={handleFieldChange("category")}>
              <option value="web">Website & Web App</option>
              <option value="mobile">Mobile App (iOS / Android)</option>
              <option value="software">Phần mềm & Hệ thống máy tính</option>
            </select>
          </label>

          <label>
            <span>Ngôn ngữ & Công nghệ sử dụng <span className="required-star">*</span></span>
            <input
              required
              value={form.languages}
              onChange={handleFieldChange("languages")}
              placeholder="VD: React, Node.js, Flutter, PostgreSQL"
            />
            <span className="admin-field-hint">Phân cách nhau bởi dấu phẩy</span>
          </label>

          {/* Optimized Price Input with formatted preview & quick presets */}
          <PriceInput
            value={form.price}
            onChange={(val) => setForm((v) => ({ ...v, price: val }))}
            currency={form.currency}
            onCurrencyChange={(curr) => setForm((v) => ({ ...v, currency: curr }))}
            label="Chi phí triển khai / Giá mẫu"
          />

          <label className="admin-form-full">
            <span>Mô tả ngắn (Hiển thị nổi bật trên thẻ dự án trang chủ)</span>
            <textarea
              value={form.description}
              onChange={handleFieldChange("description")}
              rows={2}
              placeholder="Tóm tắt giá trị cốt lõi và kết quả dự án đem lại cho người dùng…"
            />
          </label>

          <div className="admin-form-full">
            <span style={{ display: "block", marginBottom: 6, fontWeight: 600, fontSize: 13, color: "var(--admin-ink-soft)" }}>
              Ảnh bìa dự án (Cover Image)
            </span>
            <div style={{ display: "flex", gap: 12, alignItems: "flex-start", flexWrap: "wrap" }}>
              <ImageUpload
                value={form.cover_image}
                onChange={(url) => setForm((v) => ({ ...v, cover_image: url }))}
                label="Tải ảnh bìa từ máy"
              />
              <label className="admin-image-url">
                Liên kết ảnh bìa
                <input
                  type="text"
                  value={form.cover_image || ""}
                  onChange={handleFieldChange("cover_image")}
                  placeholder="https://..."
                />
              </label>
            </div>
          </div>

          <label className="admin-form-full">
            <span>Dòng tag giới thiệu (Hiển thị ở đầu trang chi tiết dự án)</span>
            <input
              value={form.detail_tag}
              onChange={handleFieldChange("detail_tag")}
              placeholder="VD: Kiến trúc vi dịch vụ chịu tải cao, sẵn sàng phục vụ 500k active users"
            />
          </label>
        </div>

        {/* ── Block Editor for Full Description ── */}
        <section className="admin-repeat" style={{ marginTop: 24 }}>
          <div className="admin-repeat-head">
            <div>
              <h4 style={{ display: "flex", alignItems: "center", gap: 8 }}>
                <Layers size={16} style={{ color: "var(--admin-accent)" }} />
                Nội dung mô tả chi tiết & bài viết dự án
              </h4>
              <p style={{ margin: "3px 0 0", fontSize: 13, color: "var(--admin-muted)" }}>
                Soạn thảo nội dung theo khối (văn bản, tiêu đề, hình ảnh minh họa). Hỗ trợ đổi thứ tự và nhân bản nhanh.
              </p>
            </div>
          </div>
          <AdminBlockEditor
            blocks={form.full_description}
            onChange={(blocks) => setForm((current) => ({ ...current, full_description: blocks }))}
          />
        </section>

        {/* ── Interactive Showcase Screens ── */}
        <section className="admin-repeat" style={{ marginTop: 28 }}>
          <div className="admin-repeat-head" style={{ alignItems: "flex-start", gap: 12 }}>
            <div>
              <h4 style={{ display: "flex", alignItems: "center", gap: 8 }}>
                {form.category === "mobile" ? (
                  <Smartphone size={17} style={{ color: "#10b981" }} />
                ) : (
                  <Globe size={17} style={{ color: "#10b981" }} />
                )}
                Trải nghiệm màn hình tương tác (Interactive Showcase)
              </h4>
              <p style={{ margin: "4px 0 0", fontSize: 13, color: "var(--admin-muted)" }}>
                Nhập các tab demo hiển thị trên khung mô phỏng {form.category === "mobile" ? "điện thoại" : "trình duyệt"} ở trang chi tiết.
              </p>
            </div>
            <button
              type="button"
              className="btn-secondary"
              style={{ fontSize: 13, padding: "7px 14px" }}
              onClick={() => addItem("gallery", createGalleryItem)}
            >
              <Plus size={14} /> Thêm màn hình demo
            </button>
          </div>

          {form.gallery.length === 0 ? (
            <div className="empty-screens-box">
              <p style={{ margin: 0, fontWeight: 600 }}>Chưa có màn hình demo nào được cấu hình.</p>
              <p style={{ margin: "4px 0 12px", fontSize: 12.5, opacity: 0.8 }}>
                Hệ thống sẽ dùng ảnh mặc định cho đến khi bạn tải lên màn hình chụp thực tế.
              </p>
              <button
                type="button"
                className="text-action"
                style={{ fontWeight: 600 }}
                onClick={() => addItem("gallery", createGalleryItem)}
              >
                + Nhấn vào đây để thêm màn hình đầu tiên
              </button>
            </div>
          ) : (
            <div className="screens-editor-list">
              {form.gallery.map((item, index) => (
                <ScreenEditorCard
                  key={index}
                  item={item}
                  index={index}
                  total={form.gallery.length}
                  category={form.category}
                  galleryUploading={galleryUploading}
                  onUploadingChange={setGalleryUploading}
                  onChange={(field, val) => handleItemDirectChange("gallery", index, field, val)}
                  onMove={(dir) => moveItem("gallery", index, dir)}
                  onRemove={() => removeItem("gallery", index)}
                />
              ))}
            </div>
          )}
        </section>

        {/* ── Cấu hình kỹ thuật ── */}
        <section className="admin-repeat">
          <div className="admin-repeat-head">
            <div>
              <h4 style={{ display: "flex", alignItems: "center", gap: 8 }}>
                <Code2 size={16} style={{ color: "var(--admin-accent)" }} />
                Thông số cấu hình kỹ thuật
              </h4>
              <p style={{ margin: "3px 0 0", fontSize: 12.5, color: "var(--admin-muted)" }}>
                Các cặp Thông số - Giá trị (VD: Hệ điều hành, RAM, Công nghệ lõi, Thời gian bảo hành).
              </p>
            </div>
            <button
              type="button"
              className="text-action"
              onClick={() => addItem("configuration", createConfigItem)}
            >
              + Thêm thông số
            </button>
          </div>
          {form.configuration.map((item, index) => (
            <div className="admin-repeat-row" key={index}>
              <input
                aria-label="Tên thông số" value={item.key}
                onChange={handleItemChange("configuration", index, "key")}
                placeholder="Tên thông số (VD: Hệ điều hành)"
              />
              <input
                aria-label="Giá trị thông số" value={item.value}
                onChange={handleItemChange("configuration", index, "value")}
                placeholder="Giá trị (VD: Linux / Ubuntu 24.04 LTS)"
              />
              <button
                type="button"
                className="icon-btn icon-danger"
                onClick={() => removeItem("configuration", index)}
                title="Xóa dòng"
              >
                <Trash2 size={14} />
              </button>
            </div>
          ))}
        </section>

        {/* ── Lộ trình phát triển ── */}
        <section className="admin-repeat" style={{ marginBottom: 12 }}>
          <div className="admin-repeat-head">
            <div>
              <h4>Lộ trình triển khai (Roadmap)</h4>
              <p style={{ margin: "3px 0 0", fontSize: 12.5, color: "var(--admin-muted)" }}>
                Các mốc giai đoạn phát triển dự án.
              </p>
            </div>
            <button
              type="button"
              className="text-action"
              onClick={() => addItem("roadmap", createRoadmapItem)}
            >
              + Thêm giai đoạn
            </button>
          </div>
          {form.roadmap.map((item, index) => (
            <div className="roadmap-editor" key={index}>
              <div className="roadmap-top">
                <input
                  aria-label="Giai đoạn" value={item.phase}
                  onChange={handleItemChange("roadmap", index, "phase")}
                  placeholder="Giai đoạn (VD: Phase 1)"
                />
                <input
                  aria-label="Tiêu đề giai đoạn" value={item.title}
                  onChange={handleItemChange("roadmap", index, "title")}
                  placeholder="Tiêu đề giai đoạn"
                />
                <select
                  aria-label="Trạng thái giai đoạn" value={item.status}
                  onChange={handleItemChange("roadmap", index, "status")}
                >
                  <option value="done">Đã hoàn thành</option>
                  <option value="current">Đang triển khai</option>
                  <option value="upcoming">Sắp triển khai</option>
                </select>
                <button
                  type="button"
                  className="icon-btn icon-danger"
                  onClick={() => removeItem("roadmap", index)}
                  title="Xóa giai đoạn"
                >
                  <Trash2 size={14} />
                </button>
              </div>
              <textarea
                aria-label="Mô tả giai đoạn" value={item.desc}
                onChange={handleItemChange("roadmap", index, "desc")}
                placeholder="Mô tả công việc thực hiện trong giai đoạn này…"
                rows={2}
                style={{ width: "100%", marginTop: 8 }}
              />
            </div>
          ))}
        </section>
      </AdminModal>

      {/* ── Projects Table ── */}
      <div className="admin-table-wrap">
        <table className="admin-table admin-mobile-list" role="table">
          <thead role="rowgroup">
            <tr role="row">
              <th role="columnheader" scope="col">Dự án</th>
              <th role="columnheader" scope="col">Phân loại</th>
              <th role="columnheader" scope="col">Công nghệ</th>
              <th role="columnheader" scope="col">Chi phí</th>
              <th role="columnheader" scope="col" style={{ textAlign: "right" }}>Thao tác</th>
            </tr>
          </thead>
          <tbody role="rowgroup">
            {filteredProjects.map((project) => (
              <tr role="row" key={project.id}>
                <td role="cell" data-label="Dự án">
                  <div className="admin-table-item">
                    {project.cover_image || project.gallery?.[0]?.image_url ? (
                      <img
                        src={project.cover_image || project.gallery?.[0]?.image_url}
                        alt=""
                        style={{
                          width: 46,
                          height: 34,
                          objectFit: "cover",
                          borderRadius: 7,
                          flexShrink: 0,
                          border: "1px solid var(--admin-border)",
                        }}
                      />
                    ) : (
                      <span className="admin-table-icon">
                        <FolderKanban size={16} />
                      </span>
                    )}
                    <div>
                      <strong>{project.name}</strong>
                      <div className="admin-table-sub">{project.description || "Chưa có mô tả ngắn"}</div>
                    </div>
                  </div>
                </td>
                <td role="cell" data-label="Phân loại">
                  <span
                    className={`status-pill status-pill-${
                      project.category === "mobile"
                        ? "published"
                        : project.category === "software"
                        ? "in_progress"
                        : "new"
                    }`}
                  >
                    {project.category === "mobile"
                      ? "Mobile App"
                      : project.category === "software"
                      ? "Phần mềm"
                      : "Website"}
                  </span>
                </td>
                <td role="cell" data-label="Công nghệ" style={{ color: "var(--admin-muted)", fontSize: 13 }}>
                  {(project.languages || []).join(", ") || "–"}
                </td>
                <td role="cell" data-label="Chi phí" style={{ fontWeight: 600 }}>
                  {Number(project.price) === 0
                    ? "Liên hệ"
                    : new Intl.NumberFormat("vi-VN", {
                        style: "currency",
                        currency: project.currency || "VND",
                      }).format(project.price || 0)}
                </td>
                <td role="cell" data-label="Thao tác">
                  <div style={{ display: "flex", gap: 6, justifyContent: "flex-end" }}>
                    <button
                      type="button"
                      className="icon-btn"
                      onClick={() => openEditForm(project)}
                      title="Chỉnh sửa dự án"
                    >
                      <Pencil size={15} />
                    </button>
                    <button
                      type="button"
                      className="icon-btn icon-danger"
                      onClick={() => deleteProject(project.id)}
                      title="Xóa dự án"
                    >
                      <Trash2 size={15} />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
            {filteredProjects.length === 0 && (
              <tr role="row">
                <td role="cell" colSpan="5" className="admin-table-empty">
                  {search
                    ? "Không tìm thấy dự án nào phù hợp với từ khóa."
                    : "Chưa có dự án nào. Bấm 'Thêm dự án mới' để tạo dự án đầu tiên."}
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
