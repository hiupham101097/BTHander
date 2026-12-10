import React, { useId } from "react";

export default function FormField({
  as: Control = "input",
  id,
  label,
  hint,
  className = "",
  required,
  inputRef,
  children,
  ...props
}) {
  const generatedId = useId();
  const fieldId = id ?? generatedId;
  const description = [props["aria-describedby"], hint && `${fieldId}-hint`].filter(Boolean).join(" ");

  return (
    <div className={`form-field ${className}`}>
      <label className="form-field-label" htmlFor={fieldId}>
        {label}{required && <span className="form-required-mark" aria-hidden="true"> *</span>}
      </label>
      <Control {...props} ref={inputRef} className="form-control" id={fieldId} required={required} aria-describedby={description || undefined}>
        {children}
      </Control>
      {hint && <small id={`${fieldId}-hint`} className="form-field-hint">{hint}</small>}
    </div>
  );
}
