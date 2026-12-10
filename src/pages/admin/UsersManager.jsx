import React, { useEffect, useState, useMemo } from "react";
import { Search, ShieldCheck, X, CheckCircle2 } from "lucide-react";

const ROLES = [
  { value: "admin", label: "Quản trị viên", badge: "role-badge-admin" },
  { value: "staff", label: "Nhân viên", badge: "role-badge-staff" },
  { value: "user", label: "Người dùng", badge: "role-badge-user" },
];

export default function UsersManager() {
  const [accounts, setAccounts] = useState([]);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [search, setSearch] = useState("");
  const [filterRole, setFilterRole] = useState("all");

  useEffect(() => { loadAccounts(); }, []);

  async function loadAccounts() {
    try {
      setError("");
      const response = await fetch("/api/accounts", { credentials: "include" });
      const body = await response.json();
      if (!response.ok) throw new Error(body.error);
      setAccounts(body.data || []);
    } catch {
      setError("Không tải được danh sách tài khoản.");
    }
  }

  async function changeRole(id, role) {
    try {
      setError("");
      setSuccess("");
      const response = await fetch(`/api/accounts/${id}`, {
        method: "PATCH",
        credentials: "include",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ role }),
      });
      const body = await response.json();
      if (!response.ok) {
        setError(body.error || "Không thể cập nhật quyền.");
        return;
      }
      setSuccess("Cập nhật quyền tài khoản thành công!");
      setTimeout(() => setSuccess(""), 3000);
      loadAccounts();
    } catch {
      setError("Không thể cập nhật quyền.");
    }
  }

  const filtered = useMemo(() => {
    return accounts.filter((acc) => {
      const matchRole = filterRole === "all" || acc.role === filterRole;
      const q = search.toLowerCase().trim();
      const matchSearch =
        !q ||
        acc.name?.toLowerCase().includes(q) ||
        acc.email?.toLowerCase().includes(q);
      return matchRole && matchSearch;
    });
  }, [accounts, search, filterRole]);

  const counts = useMemo(() => {
    return {
      total: accounts.length,
      admins: accounts.filter((a) => a.role === "admin").length,
      staff: accounts.filter((a) => a.role === "staff").length,
      users: accounts.filter((a) => a.role === "user").length,
    };
  }, [accounts]);

  return (
    <div>
      {/* ── Toolbar ── */}
      <div className="admin-toolbar">
        <div>
          <h2 className="admin-section-title">
            <ShieldCheck size={22} style={{ color: "var(--admin-accent)" }} />
            Quản lý tài khoản ({counts.total})
          </h2>
          <p className="admin-toolbar-note">
            Phân quyền tài khoản trong hệ thống ({counts.admins} quản trị viên, {counts.staff} nhân viên, {counts.users} người dùng).
          </p>
        </div>

        <div className="admin-toolbar-right">
          {/* Search */}
          <div className="admin-search">
            <Search size={15} />
            <input aria-label="Tìm tài khoản"
              placeholder="Tìm theo tên, email…"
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

          {/* Filter by role */}
          <select
            className="admin-select"
            value={filterRole}
            onChange={(e) => setFilterRole(e.target.value)}
          >
            <option value="all">Tất cả quyền ({counts.total})</option>
            {ROLES.map((r) => (
              <option key={r.value} value={r.value}>
                {r.label} ({accounts.filter((a) => a.role === r.value).length})
              </option>
            ))}
          </select>
        </div>
      </div>

      <p className="admin-note">
        <strong>Hướng dẫn phân quyền:</strong> Tài khoản được tạo khi người dùng đăng ký trên website.
        Thay đổi quyền tại đây sẽ cập nhật ngay quyền hạn của họ:
        <br />
        • <strong>Nhân viên:</strong> Có quyền viết blog cá nhân, cấu hình dự án cá nhân và xem thống kê bài viết.
        <br />
        • <strong>Quản trị viên:</strong> Có toàn quyền quản lý dự án, bài viết, sản phẩm, đội ngũ và phân quyền.
      </p>

      {error && <p className="form-error" style={{ marginBottom: 16 }}>{error}</p>}
      {success && (
        <div
          style={{
            padding: "10px 14px",
            background: "#dcfce7",
            color: "#15803d",
            borderRadius: 9,
            marginBottom: 16,
            fontSize: 13,
            fontWeight: 600,
            display: "flex",
            alignItems: "center",
            gap: 8,
          }}
        >
          <CheckCircle2 size={16} />
          {success}
        </div>
      )}

      {/* ── Table ── */}
      <div className="admin-table-wrap">
        <table className="admin-table admin-mobile-list" role="table">
          <thead role="rowgroup">
            <tr role="row">
              <th role="columnheader" scope="col">Họ và tên</th>
              <th role="columnheader" scope="col">Email đăng nhập</th>
              <th role="columnheader" scope="col">Ngày đăng ký</th>
              <th role="columnheader" scope="col">Phân quyền</th>
            </tr>
          </thead>
          <tbody role="rowgroup">
            {filtered.map((account) => {
              const roleInfo = ROLES.find((r) => r.value === account.role) || ROLES[2];
              return (
                <tr role="row" key={account.id}>
                  <td role="cell" data-label="Họ và tên">
                    <div className="admin-table-item">
                      <div className="admin-table-avatar">
                        {(account.name || "U").slice(0, 2).toUpperCase()}
                      </div>
                      <div>
                        <div className="admin-table-name">{account.name}</div>
                        <span className={`role-badge ${roleInfo.badge}`}>{roleInfo.label}</span>
                      </div>
                    </div>
                  </td>
                  <td role="cell" data-label="Email đăng nhập" style={{ color: "var(--admin-ink-soft)", fontSize: 13.5 }}>
                    {account.email}
                  </td>
                  <td role="cell" data-label="Ngày đăng ký" style={{ color: "var(--admin-muted)", fontSize: 13 }}>
                    {account.created_at
                      ? new Date(account.created_at).toLocaleDateString("vi-VN")
                      : "—"}
                  </td>
                  <td role="cell" data-label="Phân quyền">
                    <select
                      className="admin-select"
                      value={account.role}
                      onChange={(e) => changeRole(account.id, e.target.value)}
                      style={{ height: 38, fontSize: 13 }}
                    >
                      {ROLES.map((r) => (
                        <option key={r.value} value={r.value}>
                          {r.label}
                        </option>
                      ))}
                    </select>
                  </td>
                </tr>
              );
            })}
            {filtered.length === 0 && (
              <tr role="row">
                <td role="cell" colSpan="4" className="admin-table-empty">
                  Không tìm thấy tài khoản nào phù hợp với bộ lọc.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}