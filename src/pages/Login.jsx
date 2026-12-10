import React, { useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { apiRequest } from "../lib/api.js";
import FormField from "../components/ui/FormField.jsx";
import PasswordField from "../components/ui/PasswordField.jsx";
import BrandLogo from "../components/ui/BrandLogo.jsx";
import { useAuth } from "../context/AuthContext.jsx";

export default function Login() {
  const navigate = useNavigate();
  const location = useLocation();
  const { setSession } = useAuth();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);

  const submit = async (event) => {
    event.preventDefault(); setError(""); setSubmitting(true);
    try {
      const body = await apiRequest("/api/auth/login", { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ email, password }) });
      const staffAccess = ["admin", "staff"].includes(body.data.role);
      const requested = location.state?.from;
      const requestedPath = requested?.pathname;
      const canReturn = requestedPath === "/account" || (staffAccess && /^\/admin(?:\/|$)/.test(requestedPath ?? ""));
      setSession(body.data);
      navigate(canReturn ? requested : staffAccess ? "/admin" : "/account", { replace: true });
    } catch (requestError) {
      setError(requestError.status === 401 ? "Email hoặc mật khẩu chưa đúng." : requestError.message);
    } finally { setSubmitting(false); }
  };

  return <main className="auth-page"><section className="auth-card">
    <Link className="brand-link" to="/"><BrandLogo /></Link>
    <h1>Đăng nhập</h1>
    <p className="auth-subtitle">Đăng nhập để sử dụng các tính năng dành cho người dùng.</p>
    <form onSubmit={submit} className="auth-form">
      <FormField label="Email" type="email" name="email" autoComplete="username" value={email} onChange={(event) => setEmail(event.target.value)} required />
      <PasswordField id="login-password" label="Mật khẩu" name="password" autoComplete="current-password" value={password} onChange={(event) => setPassword(event.target.value)} required />
      <Link className="auth-link auth-forgot-link" to="/forgot-password">Quên mật khẩu?</Link>
      {error && <p className="auth-error" role="alert">{error}</p>}
      <button type="submit" className="btn-primary" disabled={submitting}>{submitting ? "Đang xử lý…" : "Đăng nhập"}</button>
    </form>
    <p className="auth-switch">Chưa có tài khoản? <Link className="auth-link" to="/register">Đăng ký ngay</Link></p>
  </section></main>;
}
