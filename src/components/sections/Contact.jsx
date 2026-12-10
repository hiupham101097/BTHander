import React, { useState } from "react";
import { useLocation } from "react-router-dom";
import { ArrowRight, Check, ChevronRight, ShieldCheck, Clock, Lock } from "lucide-react";
import { CONTACT_DOMAINS } from "../../constants/contact.js";
import { apiRequest } from "../../lib/api.js";

const initialForm = { name: "", email: "", phone: "", company: "", message: "" };

export default function Contact() {
  const { hash, search, key } = useLocation();
  const requestedDomain = new URLSearchParams(search).get("linh-vuc");
  const preselected = hash === "#contact" && Object.hasOwn(CONTACT_DOMAINS, requestedDomain) ? requestedDomain : "";
  const [form, setForm] = useState(initialForm);
  const [domainChoice, setDomainChoice] = useState(null);
  const [status, setStatus] = useState("idle");
  const [error, setError] = useState("");
  const selectedDomain = domainChoice?.key === key ? domainChoice.value : preselected || domainChoice?.value || "";

  const submit = async (event) => {
    event.preventDefault();
    if (status === "sending") return;
    if (!form.name.trim() || !form.message.trim()) {
      setError("Vui lòng nhập họ tên và mô tả yêu cầu.");
      setStatus("error");
      event.currentTarget.querySelector(form.name.trim() ? "#contact-message" : "#contact-name")?.focus();
      return;
    }
    setStatus("sending");
    setError("");

    const payload = {
      ...form,
      name: form.name.trim(),
      message: selectedDomain ? `[LĨNH VỰC: ${CONTACT_DOMAINS[selectedDomain]}]\n${form.message}` : form.message,
    };

    try {
      await apiRequest("/api/support", {
        method: "POST",
        credentials: "include",
        headers: { "content-type": "application/json" },
        body: JSON.stringify(payload),
      });
      setForm(initialForm);
      setStatus("sent");
    } catch (requestError) {
      setError(requestError.status >= 500
        ? "Máy chủ đang bận. Vui lòng thử gửi lại."
        : requestError.message || "Gửi yêu cầu chưa thành công. Vui lòng kiểm tra lại kết nối.");
      setStatus("error");
    }
  };

  return (
    <section className="section contact-section" id="contact" aria-label="Trao đổi kỹ thuật và bắt đầu dự án">
      <div className="wrap contact-spacious-layout">
        <div className="contact-copy-col">
          <h2 className="section-title">Trao đổi về dự án</h2>
          <p className="section-sub">
            Mô tả mục tiêu, phạm vi và tiến độ mong muốn để BThander đề xuất phương án triển khai.
          </p>
        </div>

        <div className="contact-terminal-container">
          <form onSubmit={submit} className="contact-form-spacious" aria-label="Gửi yêu cầu hợp tác">
            <fieldset className="contact-fields" disabled={status === "sending"}>
              <div className="input-group">
                <label htmlFor="contact-domain">Lĩnh vực hợp tác</label>
                <select id="contact-domain" value={selectedDomain} onChange={(event) => setDomainChoice({ key, value: event.target.value })}>
                  <option value="">Chưa xác định</option>
                  {Object.entries(CONTACT_DOMAINS).map(([id, domain]) => <option value={id} key={id}>{domain}</option>)}
                </select>
              </div>

              <div className="form-fields-grid">
                <div className="input-group">
                  <label htmlFor="contact-name">Họ và tên *</label>
                  <input
                    id="contact-name"
                    autoComplete="name"
                    required
                    type="text"
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                    placeholder="Nguyễn Văn A"
                  />
                </div>
                <div className="input-group">
                  <label htmlFor="contact-email">Email trao đổi *</label>
                  <input
                    id="contact-email"
                    autoComplete="email"
                    required
                    type="email"
                    value={form.email}
                    onChange={(e) => setForm({ ...form, email: e.target.value })}
                    placeholder="nguyenvana@gmail.com"
                  />
                </div>
              </div>

              <div className="input-group">
                <label htmlFor="contact-message">Mô tả bài toán hoặc yêu cầu kỹ thuật *</label>
                <textarea
                  id="contact-message"
                  required
                  rows={4}
                  value={form.message}
                  onChange={(e) => setForm({ ...form, message: e.target.value })}
                  placeholder="Mục tiêu của dự án, tính năng cốt lõi hoặc tài liệu bản vẽ cần triển khai..."
                />
              </div>

              <details className="contact-optional">
                <summary>Thêm số điện thoại hoặc tên công ty <span>(tùy chọn)</span></summary>
                <div className="form-fields-grid">
                  <div className="input-group">
                    <label htmlFor="contact-phone">Số điện thoại / Zalo</label>
                    <input
                      id="contact-phone"
                      autoComplete="tel"
                      type="tel"
                      value={form.phone}
                      onChange={(e) => setForm({ ...form, phone: e.target.value })}
                      placeholder="0912 345 678"
                    />
                  </div>
                  <div className="input-group">
                    <label htmlFor="contact-company">Đơn vị / Doanh nghiệp</label>
                    <input
                      id="contact-company"
                      autoComplete="organization"
                      type="text"
                      value={form.company}
                      onChange={(e) => setForm({ ...form, company: e.target.value })}
                      placeholder="Tên công ty hoặc dự án cá nhân"
                    />
                  </div>
                </div>
              </details>
            </fieldset>

            {status === "sent" && (
              <div className="contact-status-banner status-success" role="status">
                <Check size={18} />
                <div>
                  <strong>Đã gửi yêu cầu thành công!</strong>
                  <p>Kỹ sư của BThander sẽ liên hệ lại với bạn trong vòng 24 giờ.</p>
                </div>
              </div>
            )}

            {status === "error" && (
              <div className="contact-status-banner status-error" role="alert">
                <span>{error}</span>
              </div>
            )}

            <button
              type="submit"
              disabled={status === "sending"}
              className="btn-primary shiny-btn contact-submit-full"
            >
              <span className="btn-inner-text">
                {status === "sending" ? "Đang gửi yêu cầu…" : "Gửi yêu cầu hợp tác"}
                <ArrowRight size={17} />
              </span>
            </button>
          </form>
        </div>

        <div className="contact-assurances">
          <div className="contact-commitments-list">
            <div className="commitment-item">
              <div className="commitment-icon-wrap">
                <Clock size={18} />
              </div>
              <div className="commitment-desc">
                <strong>Phản hồi trong 24 giờ làm việc</strong>
                <span>Đánh giá sơ bộ và đề xuất hướng triển khai.</span>
              </div>
            </div>

            <div className="commitment-item">
              <div className="commitment-icon-wrap">
                <Lock size={18} />
              </div>
              <div className="commitment-desc">
                <strong>Bảo mật ý tưởng và tài liệu</strong>
                <span>Ký thỏa thuận bảo mật trước khi tiếp nhận tài liệu và ý tưởng chi tiết.</span>
              </div>
            </div>

            <div className="commitment-item">
              <div className="commitment-icon-wrap">
                <ShieldCheck size={18} />
              </div>
              <div className="commitment-desc">
                <strong>Bàn giao hồ sơ kỹ thuật</strong>
                <span>Bàn giao toàn bộ mã nguồn, tài liệu API và hồ sơ thiết kế CAD gốc.</span>
              </div>
            </div>
          </div>

          <div className="contact-direct-note">
            <ChevronRight size={16} className="note-chevron" />
            <span>Sẵn sàng trao đổi trực tiếp tại TP. Hồ Chí Minh hoặc họp trực tuyến toàn quốc.</span>
          </div>
        </div>
      </div>
    </section>
  );
}
