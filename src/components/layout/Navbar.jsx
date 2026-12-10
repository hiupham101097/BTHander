import React, { useEffect, useRef, useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { ArrowUpRight, ChevronDown, LayoutDashboard, LogOut, Menu, UserCircle, X } from "lucide-react";
import BrandLogo from "../ui/BrandLogo.jsx";
import { useAuth } from "../../context/AuthContext.jsx";

const NAV_ITEMS = [
  { href: "#projects", label: "Dự án" },
  { href: "#capabilities", label: "Năng lực" },
  { href: "#products", label: "Dịch vụ" },
  { href: "#team", label: "Đội ngũ" },
];

export default function Navbar() {
  const [navOpen, setNavOpen] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const mobileTrigger = useRef(null);
  const profileTrigger = useRef(null);
  const { user, isAdmin, isStaff, logout } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const accountPath = isAdmin ? "/admin/profile" : "/account";

  useEffect(() => {
    setNavOpen(false);
    setMenuOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    if (!navOpen && !menuOpen) return;
    const closeOnEscape = (event) => {
      if (event.key !== "Escape") return;
      setNavOpen(false);
      setMenuOpen(false);
      (navOpen ? mobileTrigger : profileTrigger).current?.focus();
    };
    document.addEventListener("keydown", closeOnEscape);
    return () => document.removeEventListener("keydown", closeOnEscape);
  }, [navOpen, menuOpen]);

  const signOut = async () => {
    await logout();
    navigate("/", { replace: true });
  };

  return (
    <nav className="nav" aria-label="Điều hướng chính">
      <div className="wrap nav-inner">
        <Link to="/" className="brand-link" aria-label="BThander, về trang chủ">
          <BrandLogo />
        </Link>
        <div className="nav-links">
          {NAV_ITEMS.map((item) => (
            <Link key={item.href} to={`/${item.href}`} aria-current={location.hash === item.href ? "location" : undefined}>
              {item.label}
            </Link>
          ))}
        </div>
        <div className="nav-actions">
          {user ? (
            <div className="profile-menu">
              <button
                ref={profileTrigger}
                className="profile-trigger"
                aria-label={`Tài khoản của ${user.name || "bạn"}`}
                onClick={() => { setNavOpen(false); setMenuOpen((value) => !value); }}
                aria-expanded={menuOpen}
              >
                <UserCircle size={19} />
                <span>{user.name}</span>
                <ChevronDown size={14} />
              </button>
              {menuOpen && (
                <div className="profile-dropdown">
                  <Link to={accountPath} onClick={() => setMenuOpen(false)}>
                    <UserCircle size={16} /> Hồ sơ cá nhân
                  </Link>
                  {(isAdmin || isStaff) && (
                    <Link to="/admin" onClick={() => setMenuOpen(false)}>
                      <LayoutDashboard size={16} /> Bảng quản lý
                    </Link>
                  )}
                  <button onClick={signOut}>
                    <LogOut size={16} /> Đăng xuất
                  </button>
                </div>
              )}
            </div>
          ) : (
            <div className="nav-auth">
              <Link to="/login" className="nav-login">
                Đăng nhập
              </Link>
              <Link to="/#contact" className="nav-cta">
                Bắt đầu dự án <ArrowUpRight size={15} />
              </Link>
            </div>
          )}
          <Link to="/#contact" className="nav-mobile-contact" onClick={() => { setNavOpen(false); setMenuOpen(false); }}>
            Liên hệ
          </Link>
          <button
            ref={mobileTrigger}
            className="nav-toggle"
            onClick={() => { setMenuOpen(false); setNavOpen((value) => !value); }}
            aria-expanded={navOpen}
            aria-controls={navOpen ? "public-mobile-menu" : undefined}
            aria-label={navOpen ? "Đóng menu" : "Mở menu"}
          >
            {navOpen ? <X size={21} /> : <Menu size={21} />}
          </button>
        </div>
      </div>

      {navOpen && (
        <>
          <div className="mobile-overlay" aria-hidden="true" onClick={() => { setNavOpen(false); mobileTrigger.current?.focus(); }} />
          <div className="mobile-menu" id="public-mobile-menu">
            <div className="mobile-menu-links">
              {NAV_ITEMS.map((item) => (
                <Link
                  key={item.href}
                  to={`/${item.href}`}
                  onClick={() => setNavOpen(false)}
                >
                  {item.label}
                </Link>
              ))}
              {!user ? (
                <Link to="/login" onClick={() => setNavOpen(false)}>
                  Đăng nhập
                </Link>
              ) : (
                <Link to={accountPath} onClick={() => setNavOpen(false)}>
                  Tài khoản ({user.name})
                </Link>
              )}
            </div>
            <Link
              className="mobile-menu-cta"
              to="/#contact"
              onClick={() => setNavOpen(false)}
            >
              Bắt đầu dự án <ArrowUpRight size={16} />
            </Link>
          </div>
        </>
      )}
    </nav>
  );
}
