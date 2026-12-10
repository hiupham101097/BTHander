import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import FormField from "../components/ui/FormField.jsx";
import PasswordField from "../components/ui/PasswordField.jsx";
import BrandLogo from "../components/ui/BrandLogo.jsx";
import { useAuth } from "../context/AuthContext.jsx";

const initialForm = { name: "", email: "", password: "", confirmPassword: "" };

export default function Register() {
  const navigate = useNavigate();
  const { setSession } = useAuth();
  const [form, setForm] = useState(initialForm);
  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const update = (field) => (event) => setForm({ ...form, [field]: event.target.value });

  const submit = async (event) => {
    event.preventDefault(); setError("");
    if (form.password !== form.confirmPassword) { setError("Mật khẩu xác nhận không khớp."); return; }
    setSubmitting(true);
    try {
      const response = await fetch("/api/auth/register", { method: "POST", credentials: "include", headers: { "content-type": "application/json" }, body: JSON.stringify({ name: form.name, email: form.email, password: form.password }) });
      const body = await response.json().catch(() => ({}));
      if (!response.ok) throw new Error(body.errors?.[0] || body.error || "Không thể đăng ký");
      setSession(body.data);
      navigate("/account", { replace: true });
    } catch (requestError) { setError(requestError.message); } finally { setSubmitting(false); }
  };

  return <main className="auth-page"><section className="auth-card">
    <Link className="brand-link" to="/"><BrandLogo /></Link>
    <h1>Đăng ký người dùng</h1>
    <p className="auth-subtitle">Tạo tài khoản người dùng để bắt đầu sử dụng.</p>
    <form onSubmit={submit} className="auth-form">
      <FormField label="Họ và tên" name="name" autoComplete="name" value={form.name} onChange={update("name")} required />
      <FormField label="Email" type="email" name="email" autoComplete="email" value={form.email} onChange={update("email")} required />
      <PasswordField label="Mật khẩu" name="password" minLength={10} autoComplete="new-password" value={form.password} onChange={update("password")} hint="Mật khẩu cần tối thiểu 10 ký tự." required />
      <PasswordField label="Xác nhận mật khẩu" name="confirm-password" minLength={10} autoComplete="new-password" value={form.confirmPassword} onChange={update("confirmPassword")} required />
      {error && <p className="auth-error" role="alert">{error}</p>}
      <button type="submit" className="btn-primary" disabled={submitting}>{submitting ? "Đang xử lý..." : "Đăng ký"}</button>
    </form>
    <p className="auth-switch">Đã có tài khoản? <Link className="auth-link" to="/login">Đăng nhập</Link></p>
  </section></main>;
}
