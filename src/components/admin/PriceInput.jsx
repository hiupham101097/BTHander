import React, { useId } from "react";

const PRESETS = [
  { label: "0 (Liên hệ)", value: 0 },
  { label: "500k", value: 500000 },
  { label: "1 triệu", value: 1000000 },
  { label: "2 triệu", value: 2000000 },
  { label: "5 triệu", value: 5000000 },
  { label: "10 triệu", value: 10000000 },
  { label: "20 triệu", value: 20000000 },
];

export default function PriceInput({
  value,
  onChange,
  currency = "VND",
  onCurrencyChange,
  disabled = false,
  label = "Giá dự kiến",
  required = false,
}) {
  const numValue = Number(value) || 0;
  const inputId = useId();
  const currencyCode = /^[A-Za-z]{3}$/.test(currency) ? currency.toUpperCase() : "VND";

  const formattedPreview =
    numValue === 0
      ? "Liên hệ / Miễn phí"
      : new Intl.NumberFormat("vi-VN", {
          style: "currency",
          currency: currencyCode,
        }).format(numValue);

  return (
    <div className="form-field">
      <label htmlFor={inputId} className="form-field-label">
        {label} {required && <span className="required-star">*</span>}
      </label>

      <div className="price-input-row">
        <input
          id={inputId}
          className="form-control"
          type="number"
          min="0"
          step="any"
          inputMode="decimal"
          value={value}
          onChange={(e) => onChange(e.target.value)}
          disabled={disabled}
          placeholder="0 = Liên hệ"
          style={{ flex: 1 }}
          required={required}
        />
        {onCurrencyChange ? (
          <select
            className="form-control"
            aria-label="Đơn vị tiền tệ"
            value={currency}
            onChange={(e) => onCurrencyChange(e.target.value)}
            disabled={disabled}
            style={{ width: 90 }}
          >
            <option value="VND">VND</option>
            <option value="USD">USD</option>
          </select>
        ) : (
          <span
            style={{
              padding: "0 12px",
              height: 42,
              display: "flex",
              alignItems: "center",
              background: "var(--admin-surface-subtle)",
              border: "1.5px solid var(--admin-border)",
              borderRadius: 9,
              fontWeight: 700,
              fontSize: 13,
              color: "var(--admin-muted)",
            }}
          >
            {currency}
          </span>
        )}
      </div>

      <div className="price-formatted-preview">
        Định dạng: <strong>{formattedPreview}</strong>
      </div>

      {!disabled && (
        <div className="price-presets-row">
          <span style={{ fontSize: 11, color: "var(--admin-faint)", marginRight: 2 }}>
            Chọn nhanh:
          </span>
          {PRESETS.filter((preset) => currencyCode === "VND" || preset.value === 0).map((preset) => (
            <button
              key={preset.value}
              type="button"
              className="price-preset-chip"
              onClick={() => onChange(String(preset.value))}
            >
              {preset.label}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
