import "../styles/admin.css";
import React, { useState, useEffect, useRef } from "react";
import { NavLink, Outlet, useNavigate, useLocation } from "react-router-dom";
import {
  ExternalLink,
  FileText,
  FolderKanban,
  LayoutDashboard,
  LogOut,
  Mail,
  Package,
  ShieldCheck,
  UserCircle,
  Users,
  PenSquare,
  TrendingUp,
  Menu,
  X,
} from "lucide-react";
import { useAuth } from "../context/AuthContext.jsx";
import BrandLogo from "../components/ui/BrandLogo.jsx";

const PAGE_LABELS = {
  "/admin": "Tổng quan",
  "/admin/blogs": "Blog của tôi",
  "/admin/projects": "Quản lý dự án",
  "/admin/products": "Quản lý sản phẩm",
  "/admin/team": "Đội ngũ chuyên gia",
  "/admin/articles": "Bài viết chia sẻ",
  "/admin/users": "Quản lý tài khoản",
  "/admin/contacts": "Yêu cầu liên hệ",
  "/admin/profile": "Hồ sơ cá nhân",
  "/admin/my-projects": "Dự án của tôi",
  "/admin/stats": "Thống kê bài viết",
  "/account": "Tài khoản của tôi",
};

function NavItem({ to, icon: Icon, label, end }) {
  return (
    <NavLink
      end={end}
      to={to}
      className={({ isActive }) => `admin-nav-link${isActive ? " active" : ""}`}
    >
      <Icon size={16} />
      <span>{label}</span>
    </NavLink>
  );
}

export default function AdminLayout() {
  const { user, isAdmin, isStaff, logout } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const [mobileOpen, setMobileOpen] = useState(false);
  const menuTrigger = useRef(null);
  const sidebar = useRef(null);

  // Close mobile drawer upon route change
  useEffect(() => {
    setMobileOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    if (!mobileOpen) return;
    sidebar.current?.querySelector(".admin-drawer-close")?.focus();
    const handleEscape = (event) => {
      if (event.key !== "Escape" || event.defaultPrevented) return;
      setMobileOpen(false);
      menuTrigger.current?.focus();
    };
    document.addEventListener("keydown", handleEscape);
    return () => document.removeEventListener("keydown", handleEscape);
  }, [mobileOpen]);

  const closeMenu = () => {
    setMobileOpen(false);
    menuTrigger.current?.focus();
  };

  const leave = async () => {
    await logout();
    navigate("/login", { replace: true });
  };

  const currentLabel = PAGE_LABELS[location.pathname] ?? "Bảng điều khiển";
  const roleLabel = isAdmin ? "Quản trị viên" : isStaff ? "Nhân viên" : "Người dùng";
  const roleBadgeClass = isAdmin ? "role-badge-admin" : isStaff ? "role-badge-staff" : "role-badge-user";
  const initials = user?.name ? user.name.slice(0, 2).toUpperCase() : "BT";

  return (
    <div className="root admin-shell">
      {/* ── Mobile Backdrop ── */}
      <div
        className={`admin-sidebar-backdrop ${mobileOpen ? "open" : ""}`}
        onClick={closeMenu}
        aria-hidden="true"
      />

      {/* ── Sidebar ── */}
      <aside className={`admin-sidebar ${mobileOpen ? "open" : ""}`} ref={sidebar} id="workspace-navigation">
        {/* Brand */}
        <div className="admin-brand">
          <BrandLogo compact />
          <span className="brand-logo-text">{isAdmin ? "Quản trị" : isStaff ? "Không gian nhân viên" : "Tài khoản"}</span>
          <button className="admin-drawer-close icon-btn" type="button" onClick={closeMenu} aria-label="Đóng điều hướng">
            <X size={18} />
          </button>
        </div>

        {/* Nav */}
        <nav className="admin-nav" aria-label="Điều hướng tài khoản">
          {(isAdmin || isStaff) && (
            <>
              <div className="admin-nav-section-label">Tổng quan</div>
              <NavItem end to="/admin" icon={LayoutDashboard} label="Tổng quan" />
            </>
          )}

          {/* Nội dung – cả admin và staff */}
          {(isAdmin || isStaff) && <div className="admin-nav-section-label">Nội dung</div>}
          {(isAdmin || isStaff) && (
            <NavItem to="/admin/blogs" icon={PenSquare} label="Blog của tôi" />
          )}
          {(isAdmin || isStaff) && (
            <NavItem to="/admin/my-projects" icon={FolderKanban} label="Dự án của tôi" />
          )}
          {(isAdmin || isStaff) && (
            <NavItem to="/admin/stats" icon={TrendingUp} label="Thống kê bài viết" />
          )}

          {/* Admin only */}
          {isAdmin && (
            <>
              <div className="admin-nav-section-label">Hệ thống & Dữ liệu</div>
              <NavItem to="/admin/projects" icon={FolderKanban} label="Tất cả dự án" />
              <NavItem to="/admin/articles" icon={FileText} label="Bài viết chia sẻ" />
              <NavItem to="/admin/products" icon={Package} label="Sản phẩm & Ứng dụng" />
              <NavItem to="/admin/team" icon={Users} label="Đội ngũ thành viên" />
              <NavItem to="/admin/users" icon={ShieldCheck} label="Tài khoản hệ thống" />
              <NavItem to="/admin/contacts" icon={Mail} label="Yêu cầu liên hệ" />
            </>
          )}

          <div className="admin-nav-section-label">Cá nhân</div>
          <NavItem
            to={isAdmin ? "/admin/profile" : "/account"}
            icon={UserCircle}
            label="Hồ sơ của tôi"
          />
        </nav>

        {/* Footer – user info + logout */}
        <div className="admin-sidebar-footer">
          <div className="admin-sidebar-user">
            <div className="admin-sidebar-user-avatar">{initials}</div>
            <div className="admin-sidebar-user-info">
              <div className="admin-sidebar-user-name">{user?.name || "Người dùng"}</div>
              <div className="admin-sidebar-user-role">{roleLabel}</div>
            </div>
          </div>
          <a href="/" target="_blank" rel="noopener noreferrer" className="admin-back-site">
            <ExternalLink size={15} />
            <span>Xem trang web chính</span>
          </a>
        </div>
      </aside>

      {/* ── Main ── */}
      <div className="admin-main">
        {/* Topbar */}
        <header className="admin-topbar">
          <div className="admin-topbar-left">
            <button
              ref={menuTrigger}
              type="button"
              className="admin-menu-toggle"
              onClick={() => setMobileOpen((v) => !v)}
              aria-label={mobileOpen ? "Đóng điều hướng" : "Mở điều hướng"}
              aria-expanded={mobileOpen}
              aria-controls="workspace-navigation"
            >
              {mobileOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
            <div>
              <div className="admin-topbar-title">{currentLabel}</div>
              <div className="admin-topbar-breadcrumb">
                BThander · {isAdmin ? "Quản trị hệ thống" : isStaff ? "Không gian nhân viên" : "Tài khoản cá nhân"}
              </div>
            </div>
          </div>

          <div className="admin-user">
            <div className="admin-user-info">
              <div className="admin-user-name">{user?.name}</div>
              <span className={`role-badge ${roleBadgeClass}`}>{roleLabel}</span>
            </div>
            <button
              type="button"
              className="admin-logout"
              onClick={leave}
              title="Đăng xuất khỏi hệ thống"
            >
              <LogOut size={15} />
              <span>Đăng xuất</span>
            </button>
          </div>
        </header>

        {/* Content */}
        <div className="admin-content">
          <Outlet />
        </div>
      </div>
    </div>
  );
}
