import React, { useState } from "react";
import { ImagePlus, LoaderCircle, X } from "lucide-react";
import { prepareImage } from "../../lib/prepareImage.js";
import { apiRequest } from "../../lib/api.js";

function ImagePreview({ src }) {
  const [failed, setFailed] = useState(false);
  return failed
    ? <p className="image-upload-note" role="status">Không mở được ảnh. Kiểm tra liên kết hoặc tải ảnh khác.</p>
    : <img className="image-upload-preview" src={src} alt="Ảnh xem trước" onError={() => setFailed(true)} />;
}

export default function ImageUpload({ value, onChange, onUploadingChange, label = "Tải ảnh lên", disabled = false, showPreview = true }) {
  const [uploading, setUploading] = useState(false);
  const [error, setError] = useState("");

  const upload = async (event) => {
    const file = event.target.files?.[0];
    if (!file) return;
    setUploading(true);
    onUploadingChange?.(true);
    setError("");
    try {
      const data = new FormData();
      data.append("file", await prepareImage(file));
      const body = await apiRequest("/api/media", { method: "POST", body: data, timeout: 60000 });
      if (typeof body.data?.url !== "string" || !body.data.url) {
        throw new Error("Máy chủ chưa trả về liên kết ảnh. Vui lòng thử lại.");
      }
      onChange(body.data.url);
    } catch (requestError) {
      setError(requestError.message);
    } finally {
      setUploading(false);
      onUploadingChange?.(false);
      event.target.value = "";
    }
  };

  return (
    <div className="image-upload" data-image-upload aria-busy={uploading}>
      <div style={{ display: "flex", alignItems: "center", gap: 10, flexWrap: "wrap" }}>
        <label className="image-upload-button" style={{ margin: 0 }}>
          <input className="image-upload-file" type="file" accept="image/*" onChange={upload} disabled={disabled || uploading} />
          {uploading ? <LoaderCircle size={16} className="spin" /> : <ImagePlus size={16} />}
          {uploading ? "Đang tải ảnh…" : (value ? "Đổi ảnh khác" : label)}
        </label>
        {value && !uploading && (
          <button
            type="button"
            className="icon-btn icon-danger"
            disabled={disabled}
            onClick={() => onChange("")}
            title="Xóa ảnh"
            style={{ display: "inline-flex", alignItems: "center", gap: 4, padding: "7px 10px", fontSize: 13, border: "1px solid #fca5a5", borderRadius: 4, background: "#fef2f2", color: "#dc2626", cursor: "pointer" }}
          >
            <X size={14} /> Xóa ảnh
          </button>
        )}
      </div>
      {value && showPreview && <ImagePreview key={value} src={value} />}
      {error && <small className="form-error" role="alert">{error}</small>}
    </div>
  );
}
