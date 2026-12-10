import ImageUpload from "../../components/ui/ImageUpload.jsx";
import React, { useEffect, useState, useMemo } from "react";
import {
  FileText,
  Pencil,
  Plus,
  Trash2,
  Eye,
  EyeOff,
  Search,
  X,
} from "lucide-react";
import AdminModal from "../../components/admin/AdminModal.jsx";
import AdminBlockEditor, {
  stringToBlocks,
  blocksToString,
  makeText,
} from "../../components/admin/AdminBlockEditor.jsx";

const blank = () => ({
  team_member_id: "",
  title: "",
  excerpt: "",
  blocks: [makeText()],
  thumbnail: "",
  status: "published",
});

export default function ArticlesManager() {
  const [articles, setArticles] = useState([]);
  const [members, setMembers] = useState([]);
  const [form, setForm] = useState(blank());
  const [editing, setEditing] = useState(null);
  const [open, setOpen] = useState(false);
  const [error, setError] = useState("");
  const [preview, setPreview] = useState(false);
  const [saving, setSaving] = useState(false);
  const [search, setSearch] = useState("");
  const [filterStatus, setFilterStatus] = useState("all");

  const load = () => {
    fetch("/api/articles", { credentials: "include" })
      .then((r) => r.json())
      .then((b) => setArticles(b.data || []));
    fetch("/api/team", { credentials: "include" })
      .then((r) => r.json())
      .then((b) => setMembers(b.data || []));
  };

  useEffect(() => { load(); }, []);

  const update = (field) => (e) => setForm((v) => ({ ...v, [field]: e.target.value }));

  const save = async (e) => {
    e.preventDefault();
    setSaving(true);
    setError("");
    const payload = {
      team_member_id: Number(form.team_member_id),
      title: form.title,
      excerpt: form.excerpt,
      content: blocksToString(form.blocks),
      thumbnail: form.thumbnail,
      status: form.status,
    };
    try {
      const res = await fetch(
        editing ? `/api/articles/${editing}` : "/api/articles",
        {
          method: editing ? "PATCH" : "POST",
          credentials: "include",
          headers: { "content-type": "application/json" },
          body: JSON.stringify(payload),
        }
      );
      const body = await res.json();
      if (!res.ok) throw new Error(body.error || body.errors?.[0] || "Không thể lưu bài viết.");
      setOpen(false);
      load();
    } catch (err) {
      setError(err.message || "Không thể lưu bài viết.");
    } finally {
      setSaving(false);
    }
  };

  const editArticle = (article) => {
    setEditing(article.id);
    setForm({
      team_member_id: String(article.team_member_id || ""),
      title: article.title || "",
      excerpt: article.excerpt || "",
      blocks: stringToBlocks(article.content),
      thumbnail: article.thumbnail || "",
      status: article.status || "published",
    });
    setPreview(false);
    setError("");
    setOpen(true);
  };

  const deleteArticle = async (id) => {
    if (!window.confirm("Xác nhận xóa bài viết này khỏi hệ thống?")) return;
    await fetch(`/api/articles/${id}`, { method: "DELETE", credentials: "include" });
    load();
  };

  const filteredArticles = useMemo(() => {
    return articles.filter((a) => {
      const matchStatus = filterStatus === "all" || a.status === filterStatus;
      const q = search.toLowerCase().trim();
      const matchSearch =
        !q ||
        a.title?.toLowerCase().includes(q) ||
        a.excerpt?.toLowerCase().includes(q) ||
        a.member_name?.toLowerCase().includes(q);
      return matchStatus && matchSearch;
    });
  }, [articles, search, filterStatus]);

  // Calculate approximate word count
  const wordCount = useMemo(() => {
    return form.blocks
      .filter((b) => b.type === "text" || b.type === "heading")
      .reduce((acc, b) => acc + (b.content || "").split(/\s+/).filter(Boolean).length, 0);
  }, [form.blocks]);

  return (
    <div>
      {/* ── Toolbar ── */}
      <div className="admin-toolbar">
        <div>
          <h2 className="admin-section-title">
            <FileText size={22} style={{ color: "var(--admin-accent)" }} />
            Bài viết chia sẻ ({filteredArticles.length})
          </h2>
          <p className="admin-toolbar-note">
            Quản lý các bài viết kinh nghiệm, chia sẻ chuyên môn từ các thành viên trong đội ngũ.
          </p>
        </div>

        <div className="admin-toolbar-right">
          <div className="admin-search">
            <Search size={15} />
            <input aria-label="Tìm bài viết"
              placeholder="Tìm theo tiêu đề, tác giả…"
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

          <select
            className="admin-select"
            value={filterStatus}
            onChange={(e) => setFilterStatus(e.target.value)}
          >
            <option value="all">Tất cả trạng thái</option>
            <option value="published">Đang công khai</option>
            <option value="draft">Bản nháp</option>
          </select>

          <button
            className="btn-primary admin-add"
            onClick={() => {
              setEditing(null);
              setForm(blank());
              setPreview(false);
              setError("");
              setOpen(true);
            }}
          >
            <Plus size={17} /> Viết bài mới
          </button>
        </div>
      </div>

      {error && !open && <p className="form-error" style={{ marginBottom: 16 }}>{error}</p>}

      {/* ── Modal Dialog with Sticky Header & Footer ── */}
      <AdminModal
        isOpen={open}
        onClose={() => setOpen(false)}
        title={editing ? "Chỉnh sửa bài viết chia sẻ" : "Soạn thảo bài viết mới"}
        subtitle={`Ước tính: ~${wordCount} từ · Khoảng ${Math.max(1, Math.round(wordCount / 200))} phút đọc.`}
        onSubmit={save}
        saving={saving}
        submitText={editing ? "Lưu thay đổi" : "Xuất bản bài viết"}
        maxWidth={900}
      >
        {error && <p className="form-error" style={{ marginBottom: 16 }}>{error}</p>}

        <div className="admin-form-grid">
          <label>
            <span>Tác giả bài viết <span className="required-star">*</span></span>
            <select required value={form.team_member_id} onChange={update("team_member_id")}>
              <option value="">Chọn thành viên tác giả</option>
              {members.map((m) => (
                <option key={m.id} value={m.id}>
                  {m.name} – {m.title}
                </option>
              ))}
            </select>
          </label>

          <label>
            <span>Trạng thái xuất bản</span>
            <select value={form.status} onChange={update("status")}>
              <option value="published">Công khai (Hiển thị ngay)</option>
              <option value="draft">Bản nháp (Lưu riêng)</option>
            </select>
          </label>

          <label className="admin-form-full">
            <span>Tiêu đề bài viết <span className="required-star">*</span></span>
            <input
              required
              value={form.title}
              onChange={update("title")}
              placeholder="VD: Kinh nghiệm tối ưu hóa hiệu năng ứng dụng React quy mô lớn…"
              style={{ fontSize: 15, fontWeight: 600 }}
            />
          </label>

          <label className="admin-form-full">
            <span>Tóm tắt nội dung (Excerpt)</span>
            <textarea
              rows={2}
              value={form.excerpt}
              onChange={update("excerpt")}
              placeholder="Mô tả ngắn gọn khoảng 2-3 câu hiển thị tại danh sách bài viết…"
            />
          </label>

          <div className="admin-form-full block-image-fields">
            <ImageUpload
              label="Tải ảnh bìa"
              value={form.thumbnail}
              onChange={(thumbnail) => setForm((current) => ({ ...current, thumbnail }))}
            />
            <label>
              Liên kết ảnh bìa
              <input type="text" value={form.thumbnail || ""} onChange={update("thumbnail")} />
            </label>
          </div>
        </div>

        {/* ── Content Blocks Section with Preview Toggle ── */}
        <div style={{ marginTop: 24, borderTop: "1px solid var(--admin-border)", paddingTop: 20 }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 12 }}>
            <div>
              <h4 style={{ margin: 0, fontSize: 14.5, fontWeight: 700, color: "var(--admin-ink)" }}>
                NỘI DUNG CHI TIẾT
              </h4>
              <p style={{ margin: "2px 0 0", fontSize: 12.5, color: "var(--admin-muted)" }}>
                Soạn thảo theo từng khối đoạn văn, tiêu đề mục và hình ảnh.
              </p>
            </div>
            <button
              type="button"
              className="btn-secondary"
              style={{ fontSize: 12.5, padding: "6px 12px", height: 34 }}
              onClick={() => setPreview((v) => !v)}
            >
              {preview ? <EyeOff size={14} /> : <Eye size={14} />}
              <span>{preview ? "Quay lại chỉnh sửa" : "Xem trước bài viết"}</span>
            </button>
          </div>

          {!preview ? (
            <AdminBlockEditor
              blocks={form.blocks}
              onChange={(blocks) => setForm((v) => ({ ...v, blocks }))}
            />
          ) : (
            <div
              style={{
                border: "1.5px solid var(--admin-border)",
                borderRadius: 12,
                padding: "24px 28px",
                background: "#ffffff",
                boxShadow: "0 1px 3px rgba(0,0,0,0.03)",
              }}
            >
              <h1 style={{ fontSize: 24, fontWeight: 800, margin: "0 0 16px", color: "var(--admin-ink)" }}>
                {form.title || "Chưa có tiêu đề"}
              </h1>
              {form.excerpt && (
                <p style={{ fontSize: 15, fontStyle: "italic", color: "var(--admin-muted)", margin: "0 0 20px" }}>
                  {form.excerpt}
                </p>
              )}
              {form.blocks.map((b, idx) => {
                if (b.type === "heading") {
                  return (
                    <h2
                      key={idx}
                      style={{
                        fontWeight: 700,
                        fontSize: 19,
                        margin: "24px 0 10px",
                        color: "var(--admin-ink)",
                      }}
                    >
                      {b.content}
                    </h2>
                  );
                }
                if (b.type === "image") {
                  return (
                    <div key={idx} style={{ margin: "18px 0", borderRadius: 10, overflow: "hidden" }}>
                      {b.url && (
                        <img
                          src={b.url}
                          alt={b.caption || ""}
                          style={{ width: "100%", maxHeight: 380, objectFit: "cover", borderRadius: 8 }}
                        />
                      )}
                      {b.caption && (
                        <p
                          style={{
                            background: "var(--admin-surface-subtle)",
                            padding: "8px 14px",
                            fontSize: 13,
                            color: "var(--admin-muted)",
                            fontStyle: "italic",
                            margin: "6px 0 0",
                            borderRadius: 6,
                          }}
                        >
                          {b.caption}
                        </p>
                      )}
                    </div>
                  );
                }
                return (
                  <p
                    key={idx}
                    style={{
                      fontSize: 15,
                      lineHeight: 1.8,
                      color: "var(--admin-ink-soft)",
                      whiteSpace: "pre-line",
                      marginBottom: 16,
                    }}
                  >
                    {b.content}
                  </p>
                );
              })}
            </div>
          )}
        </div>
      </AdminModal>

      {/* ── Table ── */}
      <div className="admin-table-wrap">
        <table className="admin-table admin-mobile-list" role="table">
          <thead role="rowgroup">
            <tr role="row">
              <th role="columnheader" scope="col">Bài viết</th>
              <th role="columnheader" scope="col">Tác giả</th>
              <th role="columnheader" scope="col">Trạng thái</th>
              <th role="columnheader" scope="col" style={{ textAlign: "right" }}>Thao tác</th>
            </tr>
          </thead>
          <tbody role="rowgroup">
            {filteredArticles.map((article) => (
              <tr role="row" key={article.id}>
                <td role="cell" data-label="Bài viết">
                  <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
                    {article.thumbnail ? (
                      <img
                        src={article.thumbnail}
                        alt=""
                        style={{
                          width: 48,
                          height: 34,
                          objectFit: "cover",
                          borderRadius: 7,
                          flexShrink: 0,
                          border: "1px solid var(--admin-border)",
                        }}
                      />
                    ) : (
                      <div className="admin-table-icon">
                        <FileText size={16} />
                      </div>
                    )}
                    <div>
                      <div className="admin-table-name">{article.title}</div>
                      {article.excerpt && (
                        <div className="admin-table-sub">
                          {article.excerpt.slice(0, 80)}…
                        </div>
                      )}
                    </div>
                  </div>
                </td>
                <td role="cell" data-label="Tác giả" style={{ fontSize: 13, color: "var(--admin-ink-soft)", fontWeight: 500 }}>
                  {article.member_name || "–"}
                </td>
                <td role="cell" data-label="Trạng thái">
                  <span
                    className={`status-pill ${
                      article.status === "published"
                        ? "status-pill-published"
                        : "status-pill-draft"
                    }`}
                  >
                    {article.status === "published" ? "Đang công khai" : "Bản nháp"}
                  </span>
                </td>
                <td role="cell" data-label="Thao tác">
                  <div style={{ display: "flex", gap: 6, justifyContent: "flex-end" }}>
                    <button
                      type="button"
                      className="icon-btn"
                      onClick={() => editArticle(article)}
                      title="Chỉnh sửa bài viết"
                    >
                      <Pencil size={15} />
                    </button>
                    <button
                      type="button"
                      className="icon-btn icon-danger"
                      onClick={() => deleteArticle(article.id)}
                      title="Xóa bài viết"
                    >
                      <Trash2 size={15} />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
            {!filteredArticles.length && (
              <tr role="row">
                <td role="cell" colSpan="4" className="admin-table-empty">
                  {search
                    ? "Không tìm thấy bài viết nào phù hợp."
                    : "Chưa có bài viết nào. Hãy bấm 'Viết bài mới' để tạo bài chia sẻ đầu tiên."}
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
