import React, { useCallback, useEffect, useState, useMemo } from "react";
import {
  Gift,
  Package,
  Pencil,
  Plus,
  ShoppingBag,
  Trash2,
  Users,
  Search,
  X,
  User,
  Briefcase,
  Layers,
} from "lucide-react";
import ImageUpload from "../../components/ui/ImageUpload.jsx";
import AdminModal from "../../components/admin/AdminModal.jsx";
import PriceInput from "../../components/admin/PriceInput.jsx";

const productBlank = {
  name: "",
  description: "",
  content: "",
  image_url: "",
  app_url: "",
  product_type: "trial",
  price: "0",
  currency: "VND",
  specifications: "",
  status: "published",
};

const teamBlank = {
  name: "",
  email: "",
  password: "",
  title: "",
  bio: "",
  avatar_url: "",
  profile_intro: "",
  skills: "",
  experience: "",
  featured_projects: "",
  articles: "",
  sort_order: "0",
  status: "active",
};

function TeamFields({ form, update, editing }) {
  return (
    <>
      {/* ── Nhóm 1: Tài khoản & Cơ bản ── */}
      <div className="admin-form-full">
        <h4 style={{ margin: "0 0 12px", fontSize: 14, fontWeight: 700, color: "var(--admin-ink)", display: "flex", alignItems: "center", gap: 6 }}>
          <User size={16} style={{ color: "var(--admin-accent)" }} />
          Thông tin cơ bản & Tài khoản đăng nhập
        </h4>
      </div>

      <label>
        <span>Họ và tên thành viên <span className="required-star">*</span></span>
        <input
          required
          value={form.name}
          onChange={update("name")}
          placeholder="VD: Nguyễn Văn A"
        />
      </label>

      <label>
        <span>Chức danh / Vị trí <span className="required-star">*</span></span>
        <input
          required
          value={form.title}
          onChange={update("title")}
          placeholder="VD: Senior Frontend Architect / Product Lead"
        />
      </label>

      {!editing && (
        <>
          <label>
            <span>Email đăng nhập <span className="required-star">*</span></span>
            <input
              required
              type="email"
              value={form.email}
              onChange={update("email")}
              placeholder="ten@bthander.com"
            />
          </label>
          <label>
            <span>Mật khẩu khởi tạo <span className="required-star">*</span></span>
            <input
              required
              type="text"
              minLength="10"
              value={form.password}
              onChange={update("password")}
              placeholder="Tối thiểu 10 ký tự"
            />
            <span className="admin-field-hint">Mật khẩu ban đầu để nhân viên đăng nhập</span>
          </label>
        </>
      )}

      <label>
        <span>Thứ tự sắp xếp hiển thị</span>
        <input
          required
          type="number"
          min="0"
          value={form.sort_order}
          onChange={update("sort_order")}
          placeholder="0 = Đầu tiên"
        />
      </label>

      <label>
        <span>Trạng thái hiển thị</span>
        <select value={form.status} onChange={update("status")}>
          <option value="active">Hiển thị công khai</option>
          <option value="inactive">Tạm ẩn</option>
        </select>
      </label>

      {/* ── Nhóm 2: Hồ sơ & Avatar ── */}
      <div className="admin-form-full" style={{ marginTop: 12 }}>
        <h4 style={{ margin: "0 0 12px", fontSize: 14, fontWeight: 700, color: "var(--admin-ink)", display: "flex", alignItems: "center", gap: 6 }}>
          <Briefcase size={16} style={{ color: "var(--admin-accent)" }} />
          Hồ sơ đại diện & Giới thiệu
        </h4>
      </div>

      <div className="admin-form-full">
        <span style={{ display: "block", marginBottom: 6, fontWeight: 600, fontSize: 13, color: "var(--admin-ink-soft)" }}>
          Ảnh đại diện (Avatar)
        </span>
        <div style={{ display: "flex", gap: 12, alignItems: "flex-start", flexWrap: "wrap" }}>
          <ImageUpload
            value={form.avatar_url}
            onChange={(url) => update("avatar_url")({ target: { value: url } })}
            label="Tải ảnh chân dung"
          />
          <label className="admin-image-url">
            Liên kết ảnh chân dung
            <input
              type="text"
              value={form.avatar_url || ""}
              onChange={update("avatar_url")}
              placeholder="https://..."
            />
          </label>
        </div>
      </div>

      <label className="admin-form-full">
        <span>Giới thiệu ngắn (Hiển thị thẻ trang chủ)</span>
        <textarea
          rows={2}
          value={form.bio}
          onChange={update("bio")}
          placeholder="Tóm tắt ngắn gọn năng lực và chuyên môn chính…"
        />
      </label>

      <label className="admin-form-full">
        <span>Giới thiệu chi tiết (Hiển thị trang Profile thành viên)</span>
        <textarea
          rows={4}
          value={form.profile_intro}
          onChange={update("profile_intro")}
          placeholder="Chia sẻ về định hướng nghề nghiệp, triết lý làm việc và thế mạnh bản thân…"
        />
      </label>

      {/* ── Nhóm 3: Kỹ năng & Kinh nghiệm ── */}
      <div className="admin-form-full" style={{ marginTop: 12 }}>
        <h4 style={{ margin: "0 0 12px", fontSize: 14, fontWeight: 700, color: "var(--admin-ink)", display: "flex", alignItems: "center", gap: 6 }}>
          <Layers size={16} style={{ color: "var(--admin-accent)" }} />
          Kỹ năng & Hoạt động chuyên môn
        </h4>
      </div>

      <label className="admin-form-full">
        <span>Kỹ năng & Công nghệ thành thạo</span>
        <input
          value={form.skills}
          onChange={update("skills")}
          placeholder="React, TypeScript, Next.js, Node.js, Cloudflare, Figma"
        />
        <span className="admin-field-hint">Phân cách nhau bởi dấu phẩy</span>
      </label>

      <label className="admin-form-full">
        <span>Kinh nghiệm làm việc & Các cột mốc</span>
        <textarea
          rows={3}
          value={form.experience}
          onChange={update("experience")}
          placeholder="Mỗi dòng là một mục kinh nghiệm (VD: 2024 - Nay: Tech Lead tại BThander)"
        />
        <span className="admin-field-hint">Nhập mỗi dòng một cột mốc</span>
      </label>

      <label className="admin-form-full">
        <span>Dự án tiêu biểu đã đóng góp</span>
        <textarea
          rows={3}
          value={form.featured_projects}
          onChange={update("featured_projects")}
          placeholder="Mỗi dòng là một tên dự án hoặc mô tả đóng góp"
        />
      </label>

      <label className="admin-form-full">
        <span>Góc chia sẻ & Bài viết nổi bật</span>
        <textarea
          rows={3}
          value={form.articles}
          onChange={update("articles")}
          placeholder="Mỗi dòng là một tiêu đề hoặc chủ đề chia sẻ"
        />
      </label>
    </>
  );
}

export default function CatalogManager({ kind }) {
  const product = kind === "products";
  const endpoint = product ? "/api/products" : "/api/team";
  const Icon = product ? Package : Users;
  const [items, setItems] = useState([]);
  const [productTab, setProductTab] = useState("trial");
  const [form, setForm] = useState(product ? productBlank : teamBlank);
  const [editing, setEditing] = useState(null);
  const [open, setOpen] = useState(false);
  const [error, setError] = useState("");
  const [saving, setSaving] = useState(false);
  const [search, setSearch] = useState("");

  const load = useCallback(() => {
    fetch(endpoint, { credentials: "include" })
      .then((r) => r.json())
      .then((b) => setItems(b.data || []));
  }, [endpoint]);

  useEffect(() => { load(); }, [load]);

  const update = (field) => (event) => setForm((value) => ({ ...value, [field]: event.target.value }));

  const visibleItems = useMemo(() => {
    let list = product ? items.filter((item) => item.product_type === productTab) : items;
    if (search.trim()) {
      const q = search.toLowerCase().trim();
      list = list.filter((item) =>
        item.name?.toLowerCase().includes(q) ||
        (product ? item.description?.toLowerCase().includes(q) : item.title?.toLowerCase().includes(q))
      );
    }
    return list;
  }, [items, product, productTab, search]);

  const create = () => {
    setForm(product ? { ...productBlank, product_type: productTab } : teamBlank);
    setEditing(null);
    setError("");
    setOpen(true);
  };

  const edit = (item) => {
    setEditing(item.id);
    setForm(
      product
        ? {
            name: item.name,
            description: item.description || "",
            content: item.content || "",
            image_url: item.image_url || "",
            app_url: item.app_url || "",
            product_type: item.product_type,
            price: String(item.price || 0),
            currency: item.currency || "VND",
            specifications: (item.specifications || []).join(", "),
            status: item.status || "published",
          }
        : {
            name: item.name,
            title: item.title,
            bio: item.bio || "",
            avatar_url: item.avatar_url || "",
            profile_intro: item.profile_intro || "",
            skills: (item.skills || []).join(", "),
            experience: (item.experience || []).join("\n"),
            featured_projects: (item.featured_projects || []).join("\n"),
            articles: (item.articles || []).join("\n"),
            sort_order: String(item.sort_order || 0),
            status: item.status || "active",
          }
    );
    if (product) setProductTab(item.product_type);
    setError("");
    setOpen(true);
  };

  const save = async (event) => {
    event.preventDefault();
    const lines = (value) => (value || "").split("\n").map((v) => v.trim()).filter(Boolean);
    const payload = product
      ? {
          ...form,
          description: String(form.description || "").slice(0, 1000),
          content: String(form.content || ""),
          image_url: String(form.image_url || ""),
          app_url: String(form.app_url || ""),
          price: form.product_type === "trial" ? 0 : Number(form.price),
          currency: (form.currency || "VND").toUpperCase(),
          specifications: (form.specifications || "").split(",").map((v) => v.trim()).filter(Boolean),
        }
      : {
          ...form,
          sort_order: Number(form.sort_order || 0),
          skills: (form.skills || "").split(",").map((v) => v.trim()).filter(Boolean),
          experience: lines(form.experience),
          featured_projects: lines(form.featured_projects),
          articles: lines(form.articles),
        };

    setSaving(true);
    try {
      const response = await fetch(editing ? `${endpoint}/${editing}` : endpoint, {
        method: editing ? "PATCH" : "POST",
        credentials: "include",
        headers: { "content-type": "application/json" },
        body: JSON.stringify(payload),
      });
      const body = await response.json();
      if (!response.ok) throw new Error(body.error || body.errors?.[0] || "Không thể lưu thông tin.");
      setOpen(false);
      load();
    } catch (cause) {
      setError(cause.message || "Không thể lưu thông tin.");
    } finally {
      setSaving(false);
    }
  };

  const remove = async (id) => {
    if (!window.confirm("Xác nhận xóa mục này khỏi hệ thống?")) return;
    await fetch(`${endpoint}/${id}`, { method: "DELETE", credentials: "include" });
    load();
  };

  const title = product ? "Quản lý sản phẩm" : "Đội ngũ chuyên gia";
  const addLabel = product
    ? productTab === "trial"
      ? "ứng dụng miễn phí"
      : "sản phẩm bán"
    : "thành viên mới";

  return (
    <div>
      {/* ── Toolbar ── */}
      <div className="admin-toolbar">
        <div>
          <h2 className="admin-section-title">
            <Icon size={22} style={{ color: "var(--admin-accent)" }} />
            {title} ({visibleItems.length})
          </h2>
          <p className="admin-toolbar-note">
            {product
              ? "Quản lý các sản phẩm đóng gói và ứng dụng miễn phí hiển thị trên trang chủ."
              : "Danh sách nhân sự nòng cốt, kỹ sư và chuyên gia công nghệ tại BThander."}
          </p>
        </div>

        <div className="admin-toolbar-right">
          <div className="admin-search">
            <Search size={15} />
            <input aria-label="Tìm trong danh sách"
              placeholder={`Tìm theo tên, ${product ? "mô tả" : "chức danh"}…`}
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

          <button className="btn-primary admin-add" onClick={create}>
            <Plus size={17} /> Thêm {addLabel}
          </button>
        </div>
      </div>

      {/* ── Product Segmented Tabs ── */}
      {product && (
        <div className="catalog-tabs">
          <button
            type="button"
            className={productTab === "trial" ? "active" : ""}
            onClick={() => setProductTab("trial")}
          >
            <Gift size={16} />
            <span>
              Ứng dụng dùng thử & Miễn phí
              <small>{items.filter((item) => item.product_type === "trial").length}</small>
            </span>
          </button>
          <button
            type="button"
            className={productTab === "sale" ? "active" : ""}
            onClick={() => setProductTab("sale")}
          >
            <ShoppingBag size={16} />
            <span>
              Sản phẩm thương mại & Bán
              <small>{items.filter((item) => item.product_type === "sale").length}</small>
            </span>
          </button>
        </div>
      )}

      {error && !open && <p className="form-error" style={{ marginBottom: 16 }}>{error}</p>}

      {/* ── Modal Form with Sticky Header & Footer ── */}
      <AdminModal
        isOpen={open}
        onClose={() => setOpen(false)}
        title={`${editing ? "Chỉnh sửa" : "Thêm mới"} ${addLabel}`}
        subtitle={
          product
            ? "Cung cấp đầy đủ tên, mô tả, liên kết và mức giá cho sản phẩm."
            : "Thông tin hồ sơ, tài khoản và chuyên môn của thành viên."
        }
        onSubmit={save}
        saving={saving}
        submitText={editing ? "Lưu thay đổi" : "Lưu và xuất bản"}
        maxWidth={840}
      >
        {error && <p className="form-error" style={{ marginBottom: 18 }}>{error}</p>}

        <div className="admin-form-grid">
          {product ? (
            <>
              <label>
                <span>Tên sản phẩm / Ứng dụng <span className="required-star">*</span></span>
                <input
                  required
                  value={form.name}
                  onChange={update("name")}
                  placeholder="VD: Aurix Cloud Manager"
                />
              </label>

              <label>
                <span>Phân loại nhóm <span className="required-star">*</span></span>
                <select value={form.product_type} onChange={update("product_type")}>
                  <option value="trial">Ứng dụng miễn phí / Dùng thử</option>
                  <option value="sale">Sản phẩm bán / Thương mại</option>
                </select>
              </label>

              <div className="admin-form-full">
                <span style={{ display: "block", marginBottom: 6, fontWeight: 600, fontSize: 13, color: "var(--admin-ink-soft)" }}>
                  Ảnh biểu tượng / Ảnh đại diện sản phẩm
                </span>
                <div style={{ display: "flex", gap: 12, alignItems: "flex-start", flexWrap: "wrap" }}>
                  <ImageUpload
                    value={form.image_url}
                    onChange={(url) => update("image_url")({ target: { value: url } })}
                    label="Tải ảnh sản phẩm"
                  />
                  <label className="admin-image-url">
                    Liên kết ảnh sản phẩm
                    <input
                      type="text"
                      value={form.image_url || ""}
                      onChange={update("image_url")}
                      placeholder="https://..."
                    />
                  </label>
                </div>
              </div>

              <label className="admin-form-full">
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                  <span>Mô tả ngắn gọn</span>
                  <span style={{ fontSize: 12, color: "var(--admin-muted)" }}>
                    {(form.description || "").length}/1000 ký tự
                  </span>
                </div>
                <textarea
                  rows={3}
                  maxLength={1000}
                  value={form.description}
                  onChange={update("description")}
                  placeholder="Mô tả chức năng chính và lợi ích mà sản phẩm mang lại…"
                />
              </label>

              <label className="admin-form-full">
                <span>Nội dung hướng dẫn & Giới thiệu chi tiết</span>
                <textarea
                  rows={5}
                  value={form.content}
                  onChange={update("content")}
                  placeholder="Chi tiết tính năng, cách thức cài đặt/sử dụng, cấu hình khuyến nghị…"
                />
              </label>

              <label className="admin-form-full">
                <span>Đặc điểm nổi bật (Tags / Specifications)</span>
                <input
                  value={form.specifications}
                  onChange={update("specifications")}
                  placeholder="VD: Không cần cài đặt, Tự động sao lưu, Bảo mật E2EE"
                />
                <span className="admin-field-hint">Phân cách nhau bằng dấu phẩy</span>
              </label>

              <label>
                <span>Liên kết trải nghiệm / Tải ứng dụng</span>
                <input
                  type="url"
                  value={form.app_url}
                  onChange={update("app_url")}
                  placeholder="https://app.bthander.com/..."
                />
              </label>

              <label>
                <span>Trạng thái xuất bản</span>
                <select value={form.status} onChange={update("status")}>
                  <option value="published">Đang công khai</option>
                  <option value="draft">Bản nháp (Ẩn)</option>
                </select>
              </label>

              {form.product_type === "sale" && (
                <div className="admin-form-full">
                  <PriceInput
                    value={form.price}
                    onChange={(val) => setForm((v) => ({ ...v, price: val }))}
                    currency={form.currency}
                    onCurrencyChange={(curr) => setForm((v) => ({ ...v, currency: curr }))}
                    label="Giá bán sản phẩm"
                  />
                </div>
              )}
            </>
          ) : (
            <TeamFields form={form} update={update} editing={editing} />
          )}
        </div>
      </AdminModal>

      {/* ── Table ── */}
      <div className="admin-table-wrap">
        <table className="admin-table admin-mobile-list" role="table">
          <thead role="rowgroup">
            <tr role="row">
              <th role="columnheader" scope="col">{product ? (productTab === "trial" ? "Ứng dụng miễn phí" : "Sản phẩm thương mại") : "Thành viên"}</th>
              <th role="columnheader" scope="col">{product ? "Trạng thái" : "Chức danh & Email"}</th>
              {product && <th role="columnheader" scope="col">Mức giá</th>}
              <th role="columnheader" scope="col" style={{ textAlign: "right" }}>Thao tác</th>
            </tr>
          </thead>
          <tbody role="rowgroup">
            {visibleItems.map((item) => (
              <tr role="row" key={item.id}>
                <td role="cell" data-label={product ? "Sản phẩm" : "Thành viên"}>
                  <div className="admin-table-item">
                    {product ? (
                      item.image_url ? (
                        <img
                          src={item.image_url}
                          alt=""
                          style={{
                            width: 38,
                            height: 38,
                            objectFit: "cover",
                            borderRadius: 8,
                            flexShrink: 0,
                            border: "1px solid var(--admin-border)",
                          }}
                        />
                      ) : (
                        <span className="admin-table-icon">
                          <Icon size={16} />
                        </span>
                      )
                    ) : item.avatar_url ? (
                      <img
                        src={item.avatar_url}
                        alt=""
                        className="admin-table-avatar"
                      />
                    ) : (
                      <div className="admin-table-avatar">
                        {(item.name || "U").slice(0, 2).toUpperCase()}
                      </div>
                    )}

                    <div>
                      <strong>{item.name}</strong>
                      <div className="admin-table-sub">
                        {product ? item.description : item.bio || item.title}
                      </div>
                    </div>
                  </div>
                </td>

                <td role="cell" data-label={product ? "Trạng thái" : "Chức danh và email"}>
                  {product ? (
                    <span
                      className={`status-pill status-pill-${
                        item.status === "published" ? "published" : "draft"
                      }`}
                    >
                      {item.status === "published" ? "Đang hiển thị" : "Bản nháp"}
                    </span>
                  ) : (
                    <div>
                      <div style={{ fontWeight: 600 }}>{item.title}</div>
                      <div style={{ fontSize: 12, color: "var(--admin-muted)" }}>
                        {item.status === "active" ? (
                          <span style={{ color: "#16a34a" }}>● Đang hoạt động</span>
                        ) : (
                          <span style={{ color: "#94a3b8" }}>○ Ẩn</span>
                        )}
                      </div>
                    </div>
                  )}
                </td>

                {product && (
                  <td role="cell" data-label="Mức giá" style={{ fontWeight: 600 }}>
                    {item.product_type === "trial" || Number(item.price) === 0
                      ? "Miễn phí"
                      : new Intl.NumberFormat("vi-VN", {
                          style: "currency",
                          currency: item.currency || "VND",
                        }).format(item.price || 0)}
                  </td>
                )}

                <td role="cell" data-label="Thao tác">
                  <div style={{ display: "flex", gap: 6, justifyContent: "flex-end" }}>
                    <button
                      type="button"
                      className="icon-btn"
                      onClick={() => edit(item)}
                      title="Chỉnh sửa"
                    >
                      <Pencil size={15} />
                    </button>
                    <button
                      type="button"
                      className="icon-btn icon-danger"
                      onClick={() => remove(item.id)}
                      title="Xóa"
                    >
                      <Trash2 size={15} />
                    </button>
                  </div>
                </td>
              </tr>
            ))}

            {visibleItems.length === 0 && (
              <tr role="row">
                <td role="cell" colSpan={product ? 4 : 3} className="admin-table-empty">
                  {search
                    ? "Không tìm thấy kết quả nào phù hợp với từ khóa tìm kiếm."
                    : `Chưa có ${product ? "sản phẩm nào trong nhóm này" : "thành viên nào"}.`}
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
