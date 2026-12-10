import React, { useState } from "react";
import { ImagePlus, LoaderCircle, X } from "lucide-react";
import { prepareImage } from "../../lib/prepareImage.js";
import { apiRequest } from "../../lib/api.js";
import FormField from "./FormField.jsx";

function ImagePreview({ src }) {
  const [failed, setFailed] = useState(false);
  return failed
    ? <p className="image-upload-note" role="status">Không mở được ảnh. Kiểm tra liên kết hoặc tải ảnh khác.</p>
    : <img className="image-upload-preview" src={src} alt="Ảnh xem trước" onError={() => setFailed(true)} />;
}

export default function ImageUpload({ value, onChange, onUploadingChange, label = "Tải ảnh lên", urlLabel, disabled = false }) {
  const [uploading, setUploading] = useState(false);
  const [error, setError] = useState("");
  const [previousPreview, setPreviousPreview] = useState(null);
  const previewUrl = (previousPreview ?? value ?? "").trim();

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
      <div className="image-upload-actions">
        <label className="image-upload-button">
          <input className="image-upload-file" type="file" accept="image/*" onChange={upload} disabled={disabled || uploading} />
          {uploading ? <LoaderCircle size={16} className="spin" /> : <ImagePlus size={16} />}
          {uploading ? "Đang tải ảnh…" : (value ? "Đổi ảnh khác" : label)}
        </label>
        {value && !uploading && (
          <button
            type="button"
            className="image-upload-remove"
            disabled={disabled}
            onClick={() => onChange("")}
            title="Gỡ ảnh"
          >
            <X size={14} aria-hidden="true" /> Gỡ ảnh
          </button>
        )}
      </div>
      {previewUrl && <ImagePreview key={previewUrl} src={previewUrl} />}
      {urlLabel && (
        <details className="image-upload-url">
          <summary>Dùng liên kết</summary>
          <FormField
            label={urlLabel}
            inputMode="url"
            autoCapitalize="none"
            spellCheck={false}
            value={value ?? ""}
            disabled={disabled || uploading}
            onFocus={() => setPreviousPreview(value ?? "")}
            onBlur={() => setPreviousPreview(null)}
            onChange={(event) => onChange(event.target.value)}
          />
        </details>
      )}
      {error && <small className="form-error" role="alert">{error}</small>}
    </div>
  );
}
