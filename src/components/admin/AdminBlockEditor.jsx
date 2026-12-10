import React, { useRef, useState } from "react";
import ImageUpload from "../ui/ImageUpload.jsx";
import {
  Type,
  Heading,
  Image as ImageIcon,
  ArrowUp,
  ArrowDown,
  Copy,
  Trash2,
} from "lucide-react";

export const makeText = (content = "") => ({ type: "text", content });
export const makeHeading = (content = "") => ({ type: "heading", content });
export const makeImage = (url = "", caption = "") => ({ type: "image", url, caption });

export function blocksToString(blocks) {
  return JSON.stringify(blocks);
}

export function stringToBlocks(raw) {
  if (!raw) return [makeText()];
  try {
    const parsed = JSON.parse(raw);
    if (Array.isArray(parsed)) return parsed.length ? parsed : [makeText()];
  } catch {
    /* legacy text */
  }
  return [{ type: "text", content: raw }];
}

export default function AdminBlockEditor({ blocks, onChange }) {
  const [uploading, setUploading] = useState(false);
  const latest = useRef({ blocks, onChange });
  latest.current = { blocks, onChange };

  const update = (idx, patch) => {
    const { blocks: currentBlocks, onChange: commit } = latest.current;
    const next = currentBlocks.map((block, index) => index === idx ? { ...block, ...patch } : block);
    latest.current = { blocks: next, onChange: commit };
    commit(next);
  };

  const remove = (idx) => {
    if (blocks.length <= 1) {
      onChange([makeText()]);
      return;
    }
    onChange(blocks.filter((_, i) => i !== idx));
  };

  const duplicate = (idx) => {
    const clone = { ...blocks[idx] };
    const next = [...blocks];
    next.splice(idx + 1, 0, clone);
    onChange(next);
  };

  const move = (idx, direction) => {
    const targetIdx = idx + direction;
    if (targetIdx < 0 || targetIdx >= blocks.length) return;
    const next = [...blocks];
    const temp = next[idx];
    next[idx] = next[targetIdx];
    next[targetIdx] = temp;
    onChange(next);
  };

  const add = (factory) => onChange([...blocks, factory()]);

  return (
    <div className="block-editor">
      {blocks.map((block, idx) => {
        const isHeading = block.type === "heading";
        const isImage = block.type === "image";
        const isText = block.type === "text";

        return (
          <div className="block-editor-item" key={idx}>
            <div className="block-editor-item-header">
              <span
                className={`block-type-badge ${
                  isHeading
                    ? "block-type-badge-heading"
                    : isImage
                    ? "block-type-badge-image"
                    : ""
                }`}
              >
                {isText && (
                  <>
                    <Type size={13} /> Đoạn văn
                  </>
                )}
                {isHeading && (
                  <>
                    <Heading size={13} /> Tiêu đề mục
                  </>
                )}
                {isImage && (
                  <>
                    <ImageIcon size={13} /> Hình ảnh
                  </>
                )}
              </span>

              <div className="block-editor-actions">
                <button
                  type="button"
                  className="icon-btn"
                  disabled={uploading || idx === 0}
                  onClick={() => move(idx, -1)}
                  title="Di chuyển lên trên"
                >
                  <ArrowUp size={14} />
                </button>
                <button
                  type="button"
                  className="icon-btn"
                  disabled={uploading || idx === blocks.length - 1}
                  onClick={() => move(idx, 1)}
                  title="Di chuyển xuống dưới"
                >
                  <ArrowDown size={14} />
                </button>
                <button
                  type="button"
                  className="icon-btn"
                  disabled={uploading}
                  onClick={() => duplicate(idx)}
                  title="Nhân bản khối này"
                >
                  <Copy size={14} />
                </button>
                <button
                  type="button"
                  className="icon-btn icon-danger"
                  disabled={uploading}
                  onClick={() => remove(idx)}
                  title="Xóa khối này"
                >
                  <Trash2 size={14} />
                </button>
              </div>
            </div>

            {/* Text Block Content */}
            {isText && (
              <textarea
                aria-label={`Đoạn văn ${idx + 1}`}
                rows={4}
                value={block.content}
                onChange={(e) => update(idx, { content: e.target.value })}
                placeholder="Nhập nội dung đoạn văn bản (hỗ trợ xuống dòng tự nhiên)…"
              />
            )}

            {/* Heading Block Content */}
            {isHeading && (
              <input
                type="text"
                aria-label={`Tiêu đề khối ${idx + 1}`}
                value={block.content}
                onChange={(e) => update(idx, { content: e.target.value })}
                placeholder="Nhập tiêu đề mục (VD: 1. Giới thiệu tổng quan)…"
                style={{ fontWeight: 700, fontSize: 15 }}
              />
            )}

            {/* Image Block Content */}
            {isImage && (
              <div className="block-image-fields">
                <ImageUpload
                  value={block.url}
                  label="Tải ảnh từ máy"
                  onChange={(url) => update(idx, { url })}
                  onUploadingChange={setUploading}
                  disabled={uploading}
                />
                <label>
                  Liên kết ảnh
                  <input type="text" value={block.url || ""} disabled={uploading} onChange={(e) => update(idx, { url: e.target.value })} />
                </label>
                <label>
                  Chú thích ảnh
                  <input type="text" value={block.caption || ""} onChange={(e) => update(idx, { caption: e.target.value })} />
                </label>
              </div>
            )}
          </div>
        );
      })}

      {/* Add New Block Toolbar */}
      <div className="block-add-row">
        <span style={{ fontSize: 12, fontWeight: 700, color: "var(--admin-muted)", marginRight: 4 }}>
          + THÊM KHỐI:
        </span>
        <button
          type="button"
          className="block-add-btn"
          onClick={() => add(makeText)}
        >
          <Type size={14} /> Đoạn văn
        </button>
        <button
          type="button"
          className="block-add-btn"
          onClick={() => add(makeHeading)}
        >
          <Heading size={14} /> Tiêu đề
        </button>
        <button
          type="button"
          className="block-add-btn"
          onClick={() => add(makeImage)}
        >
          <ImageIcon size={14} /> Hình ảnh
        </button>
      </div>
    </div>
  );
}
