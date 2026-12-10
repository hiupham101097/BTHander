import React, { useEffect, useId, useRef, useState } from "react";
import { X, LoaderCircle } from "lucide-react";

const pendingUpload = "[data-image-upload][aria-busy=true]";

export default function AdminModal({
  isOpen,
  onClose,
  title,
  subtitle,
  children,
  onSubmit,
  submitText = "Lưu thông tin",
  saving = false,
  maxWidth = 860,
  showFooter = true,
}) {
  const dialogRef = useRef(null);
  const titleId = useId();
  const [waitingForImage, setWaitingForImage] = useState(false);

  useEffect(() => {
    if (!isOpen) return;
    const dialog = dialogRef.current;
    const previousFocus = document.activeElement;
    const previousOverflow = document.body.style.overflow;
    setWaitingForImage(false);
    dialog.showModal();
    document.body.style.overflow = "hidden";
    return () => {
      dialog.close();
      document.body.style.overflow = previousOverflow;
      previousFocus?.focus();
    };
  }, [isOpen]);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!isOpen || !waitingForImage || !dialog) return;
    const clearWhenReady = () => {
      if (!dialog.querySelector(pendingUpload)) setWaitingForImage(false);
    };
    const observer = new MutationObserver(clearWhenReady);
    observer.observe(dialog, { attributes: true, attributeFilter: ["aria-busy"], childList: true, subtree: true });
    clearWhenReady();
    return () => observer.disconnect();
  }, [isOpen, waitingForImage]);

  if (!isOpen) return null;

  const hasPendingImage = () => Boolean(dialogRef.current?.querySelector(pendingUpload));
  const requestClose = () => {
    if (saving || hasPendingImage()) {
      if (hasPendingImage()) setWaitingForImage(true);
      return;
    }
    onClose();
  };

  return (
    <dialog
      className="admin-dialog"
      ref={dialogRef}
      aria-labelledby={titleId}
      style={{ maxWidth }}
      onCancel={(event) => {
        event.preventDefault();
        requestClose();
      }}
    >
      <form
        className="admin-modal"
        onSubmit={(event) => {
          event.preventDefault();
          if (saving) return;
          if (hasPendingImage()) {
            setWaitingForImage(true);
            return;
          }
          setWaitingForImage(false);
          onSubmit?.(event);
        }}
      >
        {/* Fixed Header */}
        <div className="admin-form-header">
          <div>
            <h3 id={titleId}>{title}</h3>
            {subtitle && (
              <p style={{ margin: "4px 0 0", fontSize: 13, color: "var(--admin-muted)" }}>
                {subtitle}
              </p>
            )}
          </div>
          <button
            type="button"
            className="icon-btn"
            onClick={requestClose}
            disabled={saving}
            aria-label="Đóng biểu mẫu"
            title="Đóng (Esc)"
          >
            <X size={18} />
          </button>
        </div>

        {/* Scrollable Body */}
        <div className="admin-modal-body" inert={saving ? "" : undefined}>{children}</div>

        {/* Fixed Footer */}
        {showFooter && (
          <div className="admin-modal-footer">
            {waitingForImage && <p role="status" className="admin-upload-wait">Ảnh đang được tải lên. Vui lòng đợi để tiếp tục.</p>}
            <button
              type="button"
              className="btn-secondary"
              onClick={requestClose}
              disabled={saving}
            >
              Hủy bỏ
            </button>
            <button
              type="submit"
              className="btn-primary"
              disabled={saving}
            >
              {saving && <LoaderCircle size={16} className="spin" />}
              {saving ? "Đang lưu…" : submitText}
            </button>
          </div>
        )}
      </form>
    </dialog>
  );
}
