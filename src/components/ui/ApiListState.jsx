import React from "react";

export default function ApiListState({ state, retry, subject, empty, hasItems }) {
  if (state === "loading") {
    return <p className="api-state" role="status">Đang tải {subject}…</p>;
  }
  if (state === "error") {
    return (
      <div className="api-state api-state-error">
        <p role="alert">Chưa thể tải {subject}.</p>
        <button className="btn-ghost" type="button" onClick={retry}>Thử lại</button>
      </div>
    );
  }
  return hasItems ? null : <p className="api-state">{empty}</p>;
}
