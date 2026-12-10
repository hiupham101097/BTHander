import React, { useState } from "react";
import { useLocation } from "react-router-dom";
import { ArrowRight, Check, ChevronRight, ShieldCheck, Clock, Lock } from "lucide-react";
import FormField from "../ui/FormField.jsx";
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

  const update = (field) => (event) => setForm((current) => ({ ...current, [field]: event.target.value }));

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
              <FormField as="select" id="contact-domain" label="Lĩnh vực hợp tác" value={selectedDomain} onChange={(event) => setDomainChoice({ key, value: event.target.value })}>
                <option value="">Chưa xác định</option>
                {Object.entries(CONTACT_DOMAINS).map(([id, domain]) => <option value={id} key={id}>{domain}</option>)}
              </FormField>

              <div className="form-fields-grid">
                <FormField id="contact-name" label="Họ và tên" name="name" autoComplete="name" value={form.name} onChange={update("name")} required />
                <FormField id="contact-email" label="Email trao đổi" name="email" type="email" autoComplete="email" value={form.email} onChange={update("email")} required />
              </div>

              <FormField
                as="textarea"
                id="contact-message"
                label="Mô tả yêu cầu"
                name="message"
                hint="Nêu mục tiêu, vài tính năng cần có hoặc mốc thời gian mong muốn."
                rows={4}
                value={form.message}
                onChange={update("message")}
                required
              />

              <details className="contact-optional">
                <summary>Thêm số điện thoại hoặc tên công ty <span>(tùy chọn)</span></summary>
                <div className="form-fields-grid">
                  <FormField id="contact-phone" label="Số điện thoại / Zalo" name="phone" type="tel" autoComplete="tel" value={form.phone} onChange={update("phone")} />
                  <FormField id="contact-company" label="Đơn vị / Doanh nghiệp" name="organization" autoComplete="organization" value={form.company} onChange={update("company")} />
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
