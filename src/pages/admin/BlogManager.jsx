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
  PenSquare,
  Clock,
} from "lucide-react";
import AdminModal from "../../components/admin/AdminModal.jsx";
import AdminBlockEditor, {
  stringToBlocks,
  blocksToString,
  makeText,
} from "../../components/admin/AdminBlockEditor.jsx";

const emptyForm = () => ({
  title: "",
  blocks: [makeText()],
  excerpt: "",
  thumbnail: "",
  status: "draft",
});

export default function BlogManager() {
  const [posts, setPosts] = useState([]);
  const [form, setForm] = useState(emptyForm());
  const [editingId, setEditingId] = useState(null);
  const [open, setOpen] = useState(false);
  const [error, setError] = useState("");
  const [saving, setSaving] = useState(false);
  const [preview, setPreview] = useState(false);
  const [search, setSearch] = useState("");
  const [filterStatus, setFilterStatus] = useState("all");

  const load = () =>
    fetch("/api/posts", { credentials: "include" })
      .then(async (r) => {
        const b = await r.json();
        if (!r.ok) throw new Error(b.error || "Không tải được danh sách bài viết");
        setPosts(b.data || []);
        setError("");
      })
      .catch((err) =>
        setError(err.message || "Không tải được danh sách bài viết.")
      );

  useEffect(() => { load(); }, []);

  const update = (field) => (e) => setForm((v) => ({ ...v, [field]: e.target.value }));

  const create = () => {
    setError("");
    setForm(emptyForm());
    setEditingId(null);
    setPreview(false);
    setOpen(true);
  };

  const edit = (post) => {
    setError("");
    setForm({
      title: post.title || "",
      blocks: stringToBlocks(post.content),
      excerpt: post.excerpt || "",
      thumbnail: post.thumbnail || "",
      status: post.status || "draft",
    });
    setEditingId(post.id);
    setPreview(false);
    setOpen(true);
  };

  const submit = async (e) => {
    e.preventDefault();
    setError("");
    setSaving(true);
    try {
      const payload = {
        title: form.title,
        content: blocksToString(form.blocks),
        excerpt: form.excerpt,
        thumbnail: form.thumbnail,
        status: form.status,
      };
      const res = await fetch(
        editingId ? `/api/posts/${editingId}` : "/api/posts",
        {
          method: editingId ? "PATCH" : "POST",
          credentials: "include",
          headers: { "content-type": "application/json" },
          body: JSON.stringify(payload),
        }
      );
      const body = await res.json();
      if (!res.ok) throw new Error(body.errors?.[0] || body.error || "Không thể lưu bài viết.");
      setOpen(false);
      load();
    } catch (err) {
      setError(err.message);
    } finally {
      setSaving(false);
    }
  };

  const remove = async (id) => {
    if (!window.confirm("Xác nhận xóa bài viết này?")) return;
    const res = await fetch(`/api/posts/${id}`, { method: "DELETE", credentials: "include" });
    if (!res.ok) { setError("Không thể xóa bài viết."); return; }
    load();
  };

  const filteredPosts = useMemo(() => {
    return posts.filter((p) => {
      const matchStatus = filterStatus === "all" || p.status === filterStatus;
      const q = search.toLowerCase().trim();
      const matchSearch =
        !q ||
        p.title?.toLowerCase().includes(q) ||
        p.excerpt?.toLowerCase().includes(q);
      return matchStatus && matchSearch;
    });
  }, [posts, search, filterStatus]);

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
            <PenSquare size={22} style={{ color: "var(--admin-accent)" }} />
            Blog cá nhân ({filteredPosts.length})
          </h2>
          <p className="admin-toolbar-note">
            Soạn thảo và đăng tải các bài chia sẻ công nghệ, kinh nghiệm lập trình trên blog của bạn.
          </p>
        </div>

        <div className="admin-toolbar-right">
          <div className="admin-search">
            <Search size={15} />
            <input aria-label="Tìm bài blog"
              placeholder="Tìm theo tiêu đề bài viết…"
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

          <button className="btn-primary admin-add" onClick={create}>
            <Plus size={17} /> Viết bài mới
          </button>
        </div>
      </div>

      {error && !open && <p className="form-error" style={{ marginBottom: 16 }}>{error}</p>}

      {/* ── Modal Dialog with Sticky Header & Footer ── */}
      <AdminModal
        isOpen={open}
        onClose={() => setOpen(false)}
        title={editingId ? "Chỉnh sửa bài viết blog" : "Soạn thảo bài viết mới"}
        subtitle={`Ước tính: ~${wordCount} từ · Khoảng ${Math.max(1, Math.round(wordCount / 200))} phút đọc.`}
        onSubmit={submit}
        saving={saving}
        submitText={editingId ? "Lưu thay đổi" : "Xuất bản bài viết"}
        maxWidth={880}
      >
        {error && <p className="form-error" style={{ marginBottom: 16 }}>{error}</p>}

        <div className="admin-form-grid">
          <label className="admin-form-full">
            <span>Tiêu đề bài viết <span className="required-star">*</span></span>
            <input
              required
              value={form.title}
              onChange={update("title")}
              placeholder="Nhập tiêu đề ấn tượng và rõ ràng…"
              style={{ fontSize: 15, fontWeight: 600 }}
            />
          </label>

          <label className="admin-form-full">
            <span>Tóm tắt bài viết (Excerpt)</span>
            <textarea
              rows={2}
              value={form.excerpt}
              onChange={update("excerpt")}
              placeholder="Tóm tắt ngắn gọn nội dung hiển thị trong danh sách…"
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

          <label>
            <span>Trạng thái bài viết</span>
            <select value={form.status} onChange={update("status")}>
              <option value="draft">Bản nháp (Lưu riêng)</option>
              <option value="published">Công khai (Hiển thị)</option>
            </select>
          </label>
        </div>

        {/* ── Content Blocks Section with Preview Toggle ── */}
        <div style={{ marginTop: 24, borderTop: "1px solid var(--admin-border)", paddingTop: 20 }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 12 }}>
            <div>
              <h4 style={{ margin: 0, fontSize: 14.5, fontWeight: 700, color: "var(--admin-ink)" }}>
                NỘI DUNG BÀI VIẾT
              </h4>
              <p style={{ margin: "2px 0 0", fontSize: 12.5, color: "var(--admin-muted)" }}>
                Tạo các đoạn văn, tiêu đề mục hoặc hình ảnh. Kéo đổi thứ tự hoặc nhân bản dễ dàng.
              </p>
            </div>
            <button
              type="button"
              className="btn-secondary"
              style={{ fontSize: 12.5, padding: "6px 12px", height: 34 }}
              onClick={() => setPreview((v) => !v)}
            >
              {preview ? <EyeOff size={14} /> : <Eye size={14} />}
              <span>{preview ? "Quay lại soạn thảo" : "Xem trước bài viết"}</span>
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
                {form.title || "Chưa có tiêu đề bài viết"}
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
              <th role="columnheader" scope="col">Trạng thái</th>
              <th role="columnheader" scope="col">Thời gian tạo</th>
              <th role="columnheader" scope="col" style={{ textAlign: "right" }}>Thao tác</th>
            </tr>
          </thead>
          <tbody role="rowgroup">
            {filteredPosts.map((post) => (
              <tr role="row" key={post.id}>
                <td role="cell" data-label="Bài viết">
                  <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
                    {post.thumbnail ? (
                      <img
                        src={post.thumbnail}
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
                      <div className="admin-table-name">{post.title}</div>
                      {post.excerpt && (
                        <div className="admin-table-sub">
                          {post.excerpt.slice(0, 80)}…
                        </div>
                      )}
                    </div>
                  </div>
                </td>
                <td role="cell" data-label="Trạng thái">
                  <span
                    className={`status-pill ${
                      post.status === "published"
                        ? "status-pill-published"
                        : "status-pill-draft"
                    }`}
                  >
                    {post.status === "published" ? "Đang công khai" : "Bản nháp"}
                  </span>
                </td>
                <td role="cell" data-label="Thời gian tạo" style={{ color: "var(--admin-muted)", fontSize: 13 }}>
                  <div style={{ display: "flex", alignItems: "center", gap: 5 }}>
                    <Clock size={13} />
                    {new Date(post.created_at).toLocaleDateString("vi-VN")}
                  </div>
                </td>
                <td role="cell" data-label="Thao tác">
                  <div style={{ display: "flex", gap: 6, justifyContent: "flex-end" }}>
                    <button
                      type="button"
                      className="icon-btn"
                      onClick={() => edit(post)}
                      title="Chỉnh sửa bài viết"
                    >
                      <Pencil size={15} />
                    </button>
                    <button
                      type="button"
                      className="icon-btn icon-danger"
                      onClick={() => remove(post.id)}
                      title="Xóa bài viết"
                    >
                      <Trash2 size={15} />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
            {!filteredPosts.length && (
              <tr role="row">
                <td role="cell" colSpan="4" className="admin-table-empty">
                  {search
                    ? "Không tìm thấy bài viết nào phù hợp."
                    : "Chưa có bài viết blog nào. Hãy bấm 'Viết bài mới' để bắt đầu chia sẻ!"}
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
