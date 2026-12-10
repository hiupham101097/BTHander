import React from "react";
import { STATS } from "../../constants/data.js";

export default function Stats() {
  return (
    <section className="stats-airy-section" id="achievements" aria-label="Thống kê năng lực">
      <div className="wrap">
        <div className="stats-floating-grid">
          {STATS.map((stat) => (
            <div className="stat-item" key={stat.label}>
              <div className="stat-number-display">{stat.value}</div>
              <div className="stat-label-text">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
