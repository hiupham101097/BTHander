import React, { useEffect, useState } from "react";
import { Mail, User, FolderKanban, ShoppingBag, MessageSquare } from "lucide-react";
import { useAuth } from "../../context/AuthContext.jsx";
import { apiRequest } from "../../lib/api.js";

const statusText = {
  new: "Mới",
  in_progress: "Đang xử lý",
  resolved: "Đã giải quyết",
  active: "Đang hoạt động",
  cancelled: "Đã hủy",
};

function ActivityTable({ title, icon: Icon, rows, columns, empty }) {
  return (
    <section className="account-section">
      <h3 style={{ display: "flex", alignItems: "center", gap: 8, fontSize: 16 }}>
        {Icon && <Icon size={18} style={{ color: "var(--admin-accent)" }} />}
        {title} ({rows.length})
      </h3>
      {rows.length === 0 ? <p className="account-empty">{empty}</p> : <div className="admin-table-wrap">
        <table className="admin-table admin-mobile-list" role="table">
          <thead role="rowgroup">
            <tr role="row">
              {columns.map((column) => (
                <th role="columnheader" scope="col" key={column.label}>{column.label}</th>
              ))}
            </tr>
          </thead>
          <tbody role="rowgroup">
            {rows.map((row) => (
              <tr role="row" key={row.id || `${row.account_id}-${row.project_id}`}>
                {columns.map((column) => (
                  <td role="cell" key={column.label} data-label={column.label}>{column.render(row)}</td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>}
    </section>
  );
}

export default function Profile() {
  const { user, isAdmin, isStaff } = useAuth();
  const [attempt, setAttempt] = useState(0);
  const [loading, setLoading] = useState(true);
  const [overview, setOverview] = useState({
    interests: [],
    purchases: [],
    consultations: [],
  });
  const [error, setError] = useState("");

  useEffect(() => {
    const controller = new AbortController();
    setError("");
    setLoading(true);
    apiRequest("/api/account-overview", { signal: controller.signal })
      .then((body) => {
        if (controller.signal.aborted) return;
        const data = body?.data;
        if (!["interests", "purchases", "consultations"].every((key) => Array.isArray(data?.[key]))) {
          throw new Error("Không đọc được dữ liệu tài khoản.");
        }
        setOverview(data);
      })
      .catch((requestError) => { if (!controller.signal.aborted) setError(requestError.message); })
      .finally(() => { if (!controller.signal.aborted) setLoading(false); });
    return () => controller.abort();
  }, [attempt]);

  const accountColumn = isAdmin
    ? [
        {
          label: "Người dùng",
          render: (row) => (
            <div>
              <strong>{row.account_name}</strong>
              <div className="admin-table-sub">{row.account_email}</div>
            </div>
          ),
        },
      ]
    : [];

  const date = (value) => (value ? new Date(value).toLocaleDateString("vi-VN") : "–");

  return (
    <div>
      <div className="admin-toolbar">
        <div>
          <h2 className="admin-section-title profile-heading">
            <User size={22} style={{ color: "var(--admin-accent)" }} />
            {isAdmin ? "Hồ sơ quản trị viên" : "Tài khoản của tôi"}
          </h2>
          <p className="admin-toolbar-note">
            Thông tin định danh và lịch sử tương tác của tài khoản trong hệ thống.
          </p>
        </div>
      </div>

      {/* ── Profile Hero Card ── */}
      <div className="profile-card">
        <div className="profile-avatar">
          <User size={26} />
        </div>
        <div>
          <div className="profile-name">{user?.name}</div>
          <div className="profile-meta">
            <Mail size={13} />
            {user?.email}
          </div>
          <span
            className={`role-badge ${
              isAdmin ? "role-badge-admin" : isStaff ? "role-badge-staff" : "role-badge-user"
            }`}
          >
            {isAdmin ? "Quản trị viên" : isStaff ? "Nhân viên" : "Người dùng"}
          </span>
        </div>
      </div>

      {error && <div className="account-load-error"><p className="form-error" role="alert">{error}</p><button type="button" className="btn-secondary" onClick={() => setAttempt((value) => value + 1)}>Thử lại</button></div>}
      {loading && <p role="status">Đang tải lịch sử tài khoản…</p>}

      {!loading && !error && <>
      <ActivityTable
        title={isAdmin ? "Dự án được người dùng quan tâm" : "Dự án đã quan tâm"}
        icon={FolderKanban}
        rows={overview.interests}
        empty="Chưa có dự án nào được quan tâm."
        columns={[
          ...accountColumn,
          {
            label: "Dự án",
            render: (row) => <strong>{row.project_name}</strong>,
          },
          {
            label: "Thời gian",
            render: (row) => (
              <span style={{ color: "var(--admin-muted)", fontSize: 13 }}>
                {date(row.created_at)}
              </span>
            ),
          },
        ]}
      />

      <ActivityTable
        title={isAdmin ? "Giao dịch dự án của khách hàng" : "Dự án đã mua / Đăng ký"}
        icon={ShoppingBag}
        rows={overview.purchases}
        empty="Chưa có giao dịch dự án nào."
        columns={[
          ...accountColumn,
          {
            label: "Dự án",
            render: (row) => <strong>{row.project_name}</strong>,
          },
          {
            label: "Trạng thái",
            render: (row) => (
              <span className="status-pill status-pill-published">
                {statusText[row.status] || row.status}
              </span>
            ),
          },
          {
            label: "Thời gian",
            render: (row) => (
              <span style={{ color: "var(--admin-muted)", fontSize: 13 }}>
                {date(row.created_at)}
              </span>
            ),
          },
        ]}
      />

      <ActivityTable
        title={isAdmin ? "Yêu cầu tư vấn của người dùng" : "Yêu cầu tư vấn của bạn"}
        icon={MessageSquare}
        rows={overview.consultations}
        empty="Chưa có yêu cầu tư vấn nào."
        columns={[
          ...accountColumn,
          {
            label: "Nội dung yêu cầu",
            render: (row) => (
              <div style={{ maxWidth: 450, lineHeight: 1.5 }}>
                {row.message}
              </div>
            ),
          },
          {
            label: "Trạng thái",
            render: (row) => (
              <span
                className={`status-pill ${
                  row.status === "resolved"
                    ? "status-pill-resolved"
                    : row.status === "in_progress"
                    ? "status-pill-in_progress"
                    : "status-pill-new"
                }`}
              >
                {statusText[row.status] || row.status}
              </span>
            ),
          },
        ]}
      />
      </>}
    </div>
  );
}
