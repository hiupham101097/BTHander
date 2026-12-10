import React, { useId, useState } from "react";

export default function PasswordField({ id, label, hint, ...props }) {
  const generatedId = useId();
  const fieldId = id ?? generatedId;
  const [visible, setVisible] = useState(false);
  const description = [props["aria-describedby"], hint && `${fieldId}-hint`].filter(Boolean).join(" ");

  return (
    <div className="form-field">
      <label className="form-field-label" htmlFor={fieldId}>
        {label}{props.required && <span className="form-required-mark" aria-hidden="true"> *</span>}
      </label>
      <div className="password-field">
        <input
          {...props}
          id={fieldId}
          className="form-control"
          type={visible ? "text" : "password"}
          autoCapitalize="none"
          spellCheck={false}
          aria-describedby={description || undefined}
        />
        <button type="button" className="password-toggle" aria-label={`${visible ? "Ẩn" : "Hiện"} ${label.toLowerCase()}`} onClick={() => setVisible((value) => !value)}>
          {visible ? "Ẩn" : "Hiện"}
        </button>
      </div>
      {hint && <small id={`${fieldId}-hint`} className="form-field-hint">{hint}</small>}
    </div>
  );
}
