import React, { useEffect, useState, useMemo } from "react";
import { Mail, Search, X, Phone, Eye } from "lucide-react";
import AdminModal from "../../components/admin/AdminModal.jsx";

export default function ContactsManager() {
  const [contacts, setContacts] = useState([]);
  const [error, setError] = useState("");
  const [search, setSearch] = useState("");
  const [filterStatus, setFilterStatus] = useState("all");
  const [selectedContact, setSelectedContact] = useState(null);

  const load = () =>
    fetch("/api/support", { credentials: "include" })
      .then(async (response) => {
        const body = await response.json();
        if (!response.ok) throw new Error(body.error);
        setContacts(body.data || []);
      })
      .catch(() => setError("Không tải được thông tin liên hệ."));

  useEffect(() => { load(); }, []);

  const updateStatus = async (id, status) => {
    try {
      const response = await fetch(`/api/support/${id}`, {
        method: "PATCH",
        credentials: "include",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ status }),
      });
      if (!response.ok) {
        setError("Không thể cập nhật trạng thái.");
        return;
      }
      if (selectedContact && selectedContact.id === id) {
        setSelectedContact((prev) => ({ ...prev, status }));
      }
      load();
    } catch {
      setError("Không thể cập nhật trạng thái.");
    }
  };

  const filteredContacts = useMemo(() => {
    return contacts.filter((c) => {
      const matchStatus = filterStatus === "all" || c.status === filterStatus;
      const q = search.toLowerCase().trim();
      const matchSearch =
        !q ||
        c.name?.toLowerCase().includes(q) ||
        c.email?.toLowerCase().includes(q) ||
        c.phone?.toLowerCase().includes(q) ||
        c.message?.toLowerCase().includes(q);
      return matchStatus && matchSearch;
    });
  }, [contacts, search, filterStatus]);

  const counts = useMemo(() => {
    return {
      total: contacts.length,
      new: contacts.filter((c) => c.status === "new").length,
      in_progress: contacts.filter((c) => c.status === "in_progress").length,
      resolved: contacts.filter((c) => c.status === "resolved").length,
    };
  }, [contacts]);

  return (
    <div>
      {/* ── Toolbar ── */}
      <div className="admin-toolbar">
        <div>
          <h2 className="admin-section-title">
            <Mail size={22} style={{ color: "var(--admin-accent)" }} />
            Yêu cầu liên hệ ({counts.total})
          </h2>
          <p className="admin-toolbar-note">
            Các tin nhắn và yêu cầu tư vấn kỹ thuật khách hàng gửi từ website ({counts.new} mới, {counts.in_progress} đang xử lý).
          </p>
        </div>

        <div className="admin-toolbar-right">
          <div className="admin-search">
            <Search size={15} />
            <input aria-label="Tìm yêu cầu liên hệ"
              placeholder="Tìm theo tên, email, SĐT, nội dung…"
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
            <option value="all">Tất cả trạng thái ({counts.total})</option>
            <option value="new">Mới tiếp nhận ({counts.new})</option>
            <option value="in_progress">Đang xử lý ({counts.in_progress})</option>
            <option value="resolved">Đã xử lý xong ({counts.resolved})</option>
          </select>
        </div>
      </div>

      {error && <p className="form-error" style={{ marginBottom: 16 }}>{error}</p>}

      {/* ── Detail Modal ── */}
      {selectedContact && (
        <AdminModal
          isOpen={true}
          onClose={() => setSelectedContact(null)}
          title={`Chi tiết liên hệ từ: ${selectedContact.name}`}
          subtitle={`Gửi ngày ${selectedContact.created_at ? new Date(selectedContact.created_at).toLocaleDateString("vi-VN") : "Gần đây"}`}
          showFooter={false}
          maxWidth={640}
        >
          <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12, padding: 14, background: "var(--admin-surface-subtle)", borderRadius: 10 }}>
              <div>
                <span style={{ fontSize: 12, color: "var(--admin-muted)" }}>Email khách hàng</span>
                <div style={{ fontWeight: 600, color: "var(--admin-ink)" }}>
                  <a href={`mailto:${selectedContact.email}`} style={{ color: "var(--admin-accent)", overflowWrap: "anywhere" }}>
                    {selectedContact.email}
                  </a>
                </div>
              </div>
              <div>
                <span style={{ fontSize: 12, color: "var(--admin-muted)" }}>Số điện thoại</span>
                <div style={{ fontWeight: 600, color: "var(--admin-ink)" }}>
                  {selectedContact.phone ? (
                    <a href={`tel:${selectedContact.phone}`} style={{ color: "var(--admin-accent)" }}>
                      {selectedContact.phone}
                    </a>
                  ) : (
                    "Chưa cung cấp"
                  )}
                </div>
              </div>
            </div>

            <div>
              <span style={{ fontSize: 13, fontWeight: 700, color: "var(--admin-ink)", display: "block", marginBottom: 6 }}>
                Nội dung yêu cầu / Tin nhắn:
              </span>
              <div
                style={{
                  padding: 16,
                  borderRadius: 10,
                  border: "1.5px solid var(--admin-border)",
                  background: "#ffffff",
                  fontSize: 14,
                  lineHeight: 1.7,
                  color: "var(--admin-ink-soft)",
                  whiteSpace: "pre-wrap",
                  overflowWrap: "anywhere",
                }}
              >
                {selectedContact.message}
              </div>
            </div>

            <div>
              <span style={{ fontSize: 13, fontWeight: 700, color: "var(--admin-ink)", display: "block", marginBottom: 6 }}>
                Cập nhật trạng thái xử lý:
              </span>
              <select
                className="admin-select"
                value={selectedContact.status}
                onChange={(e) => updateStatus(selectedContact.id, e.target.value)}
                style={{ width: "100%" }}
              >
                <option value="new">Mới tiếp nhận</option>
                <option value="in_progress">Đang xử lý / Đã phản hồi</option>
                <option value="resolved">Đã hoàn tất / Đã giải quyết</option>
              </select>
            </div>
          </div>
        </AdminModal>
      )}

      {/* ── Table ── */}
      <div className="admin-table-wrap">
        <table className="admin-table admin-mobile-list" role="table">
          <thead role="rowgroup">
            <tr role="row">
              <th role="columnheader" scope="col">Khách hàng</th>
              <th role="columnheader" scope="col">Thông tin liên hệ</th>
              <th role="columnheader" scope="col">Nội dung tin nhắn</th>
              <th role="columnheader" scope="col">Trạng thái</th>
              <th role="columnheader" scope="col" style={{ textAlign: "right" }}>Xem</th>
            </tr>
          </thead>
          <tbody role="rowgroup">
            {filteredContacts.map((contact) => (
              <tr role="row" key={contact.id}>
                  <td role="cell" data-label="Khách hàng">
                    <div className="admin-table-item">
                      <span className="admin-table-icon">
                        <Mail size={16} />
                      </span>
                      <div>
                        <strong>{contact.name}</strong>
                      </div>
                    </div>
                  </td>
                  <td role="cell" data-label="Thông tin liên hệ">
                    <div style={{ fontSize: 13.5, color: "var(--admin-ink-soft)" }}>{contact.email}</div>
                    {contact.phone && (
                      <div style={{ fontSize: 12, color: "var(--admin-muted)", display: "flex", alignItems: "center", gap: 4, marginTop: 2 }}>
                        <Phone size={11} /> {contact.phone}
                      </div>
                    )}
                  </td>
                  <td role="cell" data-label="Nội dung tin nhắn">
                    <button
                      type="button"
                      className="admin-table-sub admin-message-preview"
                      onClick={() => setSelectedContact(contact)}
                      title="Bấm để xem chi tiết tin nhắn"
                    >
                      {contact.message}
                    </button>
                  </td>
                  <td role="cell" data-label="Trạng thái">
                    <select
                      className="admin-select"
                      aria-label={`Trạng thái liên hệ của ${contact.name}`}
                      value={contact.status}
                      onChange={(event) => updateStatus(contact.id, event.target.value)}
                      style={{ height: 36, fontSize: 12.5 }}
                    >
                      <option value="new">Mới tiếp nhận</option>
                      <option value="in_progress">Đang xử lý</option>
                      <option value="resolved">Đã xử lý</option>
                    </select>
                  </td>
                  <td role="cell" data-label="Thao tác" style={{ textAlign: "right" }}>
                    <button
                      type="button"
                      className="icon-btn"
                      onClick={() => setSelectedContact(contact)}
                      title="Xem toàn bộ nội dung"
                    >
                      <Eye size={15} />
                    </button>
                  </td>
                </tr>
            ))}
            {!filteredContacts.length && (
              <tr role="row">
                <td role="cell" colSpan="5" className="admin-table-empty">
                  {search
                    ? "Không tìm thấy yêu cầu liên hệ nào phù hợp."
                    : "Chưa có yêu cầu liên hệ nào từ khách hàng."}
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
