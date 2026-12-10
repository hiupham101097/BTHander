import React, { useState, useRef, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import { ArrowLeft, CheckCircle, KeyRound, Mail, RefreshCw, ShieldCheck } from "lucide-react";
import FormField from "../components/ui/FormField.jsx";
import PasswordField from "../components/ui/PasswordField.jsx";
import BrandLogo from "../components/ui/BrandLogo.jsx";

/* ============================================================
   STEP INDICATOR
   ============================================================ */
function StepBar({ step }) {
  const steps = ["Nhập email", "Xác nhận OTP", "Mật khẩu mới"];
  return (
    <div className="fp-steps">
      {steps.map((label, idx) => (
        <React.Fragment key={idx}>
          <div className={`fp-step ${idx < step ? "fp-step-done" : idx === step ? "fp-step-active" : ""}`}>
            <div className="fp-step-dot">
              {idx < step ? <CheckCircle size={14} /> : idx + 1}
            </div>
            <span>{label}</span>
          </div>
          {idx < steps.length - 1 && (
            <div className={`fp-step-line ${idx < step ? "fp-step-line-done" : ""}`} />
          )}
        </React.Fragment>
      ))}
    </div>
  );
}

/* ============================================================
   STEP 1 – Enter email
   ============================================================ */
function StepEmail({ onNext }) {
  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const submit = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);
    try {
      const res = await fetch("/api/auth/forgot-password", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ email }),
      });
      const body = await res.json();
      if (!res.ok) throw new Error(body.error || "Không thể gửi OTP");
      /* DEV mode: backend returns otp directly */
      onNext(email.trim().toLowerCase(), body.otp || null);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <div className="auth-icon-wrap">
        <Mail size={26} />
      </div>
      <h1>Quên mật khẩu</h1>
      <p className="auth-subtitle">
        Nhập địa chỉ email đã đăng ký. Chúng tôi sẽ gửi mã OTP 6 số để xác nhận danh tính.
      </p>
      <form onSubmit={submit} className="auth-form">
        <FormField label="Email" type="email" name="email" autoComplete="email" value={email} onChange={(event) => setEmail(event.target.value)} required />
        {error && <p className="auth-error" role="alert">{error}</p>}
        <button type="submit" className="btn-primary" disabled={loading}>
          {loading ? "Đang gửi…" : "Gửi mã OTP"}
        </button>
      </form>
    </>
  );
}

/* ============================================================
   STEP 2 – Enter OTP
   ============================================================ */
function StepOtp({ email, devOtp, onNext }) {
  const [otp, setOtp] = useState("");
  const [loading, setLoading] = useState(false);
  const [resending, setResending] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [countdown, setCountdown] = useState(60);
  const codeInput = useRef(null);

  useEffect(() => {
    codeInput.current?.focus();
    if (devOtp) setOtp(String(devOtp).replace(/\D/g, "").slice(0, 6));
  }, [devOtp]);

  /* Countdown for resend */
  useEffect(() => {
    if (countdown <= 0) return;
    const t = setTimeout(() => setCountdown((v) => v - 1), 1000);
    return () => clearTimeout(t);
  }, [countdown]);

  const submit = async (e) => {
    e.preventDefault();
    if (!/^\d{6}$/.test(otp)) { setError("Vui lòng nhập đủ 6 chữ số"); return; }
    setError("");
    setLoading(true);
    try {
      const res = await fetch("/api/auth/verify-otp", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ email, otp }),
      });
      const body = await res.json();
      if (!res.ok) throw new Error(body.error || "Mã OTP không đúng");
      onNext(body.resetToken);
    } catch (err) {
      setError(err.message);
      setOtp("");
      codeInput.current?.focus();
    } finally {
      setLoading(false);
    }
  };

  const resend = async () => {
    if (countdown > 0) return;
    setResending(true);
    setError("");
    try {
      const res = await fetch("/api/auth/forgot-password", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ email }),
      });
      const body = await res.json();
      if (!res.ok) throw new Error(body.error || "Không thể gửi lại OTP");
      setOtp(body.otp ? String(body.otp).replace(/\D/g, "").slice(0, 6) : "");
      codeInput.current?.focus();
      setSuccess("Đã gửi lại mã OTP mới!");
      setCountdown(60);
      setTimeout(() => setSuccess(""), 3000);
    } catch (err) {
      setError(err.message);
    } finally {
      setResending(false);
    }
  };

  return (
    <>
      <div className="auth-icon-wrap fp-icon-otp">
        <ShieldCheck size={26} />
      </div>
      <h1>Nhập mã OTP</h1>
      <p className="auth-subtitle">
        Chúng tôi đã gửi mã 6 chữ số tới <strong>{email}</strong>.
        Mã có hiệu lực trong <strong>10 phút</strong>.
      </p>
      <form onSubmit={submit} className="auth-form">
        <FormField
          label="Mã xác nhận"
          name="otp"
          inputRef={codeInput}
          inputMode="numeric"
          autoComplete="one-time-code"
          pattern="[0-9]{6}"
          title="Nhập đủ 6 chữ số"
          required
          value={otp}
          onChange={(event) => setOtp(event.target.value.replace(/\D/g, "").slice(0, 6))}
        />

        {error && <p className="auth-error" role="alert">{error}</p>}
        {success && <p className="form-message form-success">{success}</p>}

        <button type="submit" className="btn-primary" disabled={loading}>
          {loading ? "Đang xác nhận…" : "Xác nhận OTP"}
        </button>
      </form>

      <div className="fp-resend">
        <button
          className="fp-resend-btn"
          onClick={resend}
          disabled={countdown > 0 || resending}
        >
          <RefreshCw size={13} />
          {resending ? "Đang gửi lại…" : countdown > 0 ? `Gửi lại sau ${countdown}s` : "Gửi lại mã OTP"}
        </button>
      </div>
    </>
  );
}

/* ============================================================
   STEP 3 – New password
   ============================================================ */
function StepNewPassword({ email, resetToken, onDone }) {
  const [password, setPassword] = useState("");
  const [confirm, setConfirm] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  /* Password strength */
  const strength = (() => {
    if (!password) return 0;
    let s = 0;
    if (password.length >= 10) s++;
    if (/[A-Z]/.test(password)) s++;
    if (/[0-9]/.test(password)) s++;
    if (/[^A-Za-z0-9]/.test(password)) s++;
    return s;
  })();
  const strengthLabel = ["", "Yếu", "Trung bình", "Khá", "Mạnh"][strength];
  const strengthColor = ["", "#ef4444", "#f97316", "#eab308", "#22c55e"][strength];

  const submit = async (e) => {
    e.preventDefault();
    if (password !== confirm) { setError("Mật khẩu xác nhận không khớp"); return; }
    if (password.length < 10) { setError("Mật khẩu phải có ít nhất 10 ký tự"); return; }
    setError("");
    setLoading(true);
    try {
      const res = await fetch("/api/auth/reset-password", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ email, resetToken, newPassword: password }),
      });
      const body = await res.json();
      if (!res.ok) throw new Error(body.error || "Không thể đặt lại mật khẩu");
      onDone();
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <div className="auth-icon-wrap fp-icon-key">
        <KeyRound size={26} />
      </div>
      <h1>Mật khẩu mới</h1>
      <p className="auth-subtitle">
        Đặt mật khẩu mới cho tài khoản <strong>{email}</strong>.
        Tối thiểu 10 ký tự.
      </p>
      <form onSubmit={submit} className="auth-form">
        <PasswordField label="Mật khẩu mới" name="password" minLength={10} autoComplete="new-password" value={password} onChange={(event) => setPassword(event.target.value)} required />
          {/* Strength bar */}
          {password && (
            <div className="fp-strength">
              <div className="fp-strength-bar">
                {[1, 2, 3, 4].map((i) => (
                  <div
                    key={i}
                    className="fp-strength-seg"
                    style={{ background: i <= strength ? strengthColor : "#e2e8f0" }}
                  />
                ))}
              </div>
              <span style={{ color: strengthColor, fontSize: 11.5, fontWeight: 700 }}>
                {strengthLabel}
              </span>
            </div>
          )}

        <PasswordField label="Xác nhận mật khẩu" name="confirm-password" minLength={10} autoComplete="new-password" value={confirm} onChange={(event) => setConfirm(event.target.value)} required />
        {confirm && password !== confirm && <p className="auth-error" role="status">Mật khẩu không khớp.</p>}

        {error && <p className="auth-error" role="alert">{error}</p>}
        <button type="submit" className="btn-primary" disabled={loading}>
          {loading ? "Đang lưu…" : "Đặt lại mật khẩu"}
        </button>
      </form>
    </>
  );
}

/* ============================================================
   STEP 4 – Success
   ============================================================ */
function StepSuccess() {
  const navigate = useNavigate();
  useEffect(() => {
    const t = setTimeout(() => navigate("/login", { replace: true }), 4000);
    return () => clearTimeout(t);
  }, [navigate]);
  return (
    <>
      <div className="auth-icon-wrap fp-icon-success">
        <CheckCircle size={30} />
      </div>
      <h1>Thành công!</h1>
      <p className="auth-subtitle" style={{ textAlign: "center" }}>
        Mật khẩu của bạn đã được đặt lại thành công.
        <br />
        Đang chuyển hướng đến trang đăng nhập…
      </p>
      <Link to="/login" className="btn-primary" style={{ textAlign: "center", marginTop: 8 }}>
        Đăng nhập ngay
      </Link>
    </>
  );
}

/* ============================================================
   MAIN PAGE
   ============================================================ */
export default function ForgotPassword() {
  const [step, setStep] = useState(0);
  const [email, setEmail] = useState("");
  const [devOtp, setDevOtp] = useState(null);
  const [resetToken, setResetToken] = useState("");

  return (
    <main className="auth-page">
      <section className="auth-card fp-card">
        <Link className="brand-link" to="/">
          <BrandLogo />
        </Link>

        <StepBar step={step} />

        {step === 0 && (
          <StepEmail
            onNext={(em, otp) => {
              setEmail(em);
              setDevOtp(otp);
              setStep(1);
            }}
          />
        )}
        {step === 1 && (
          <StepOtp
            email={email}
            devOtp={devOtp}
            onNext={(token) => {
              setResetToken(token);
              setStep(2);
            }}
          />
        )}
        {step === 2 && (
          <StepNewPassword
            email={email}
            resetToken={resetToken}
            onDone={() => setStep(3)}
          />
        )}
        {step === 3 && <StepSuccess />}

        {step < 3 && (
          <p className="auth-switch" style={{ marginTop: 16 }}>
            <Link className="auth-link" to="/login" style={{ display: "inline-flex", alignItems: "center", gap: 5 }}>
              <ArrowLeft size={13} /> Quay lại đăng nhập
            </Link>
          </p>
        )}
      </section>
    </main>
  );
}
