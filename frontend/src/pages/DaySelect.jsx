// src/pages/DaySelect.jsx
import React from "react";

const DAYS = ["월","화","수","목","금","토","일"];
const PARTS = ["가슴","하체","어깨","등","팔","전신"];

export default function DaySelect({ push, type }) {
  const goto = (to) => {
    if (typeof push === "function") return push(to);
    window.history.pushState({}, "", to);
    window.scrollTo(0, 0);
    window.dispatchEvent(new Event("route-change"));
  };

  // 공통 스타일
  const rowWrap = {
    display: "grid",
    gridTemplateColumns: "120px 1fr",
    alignItems: "center",
    gap: 16,
    padding: "16px 12px",
    background: "#e9f0fb",
    borderBottom: "1px solid #c9d6ee",
  };
  const dayBadge = {
    width: 72, height: 72, borderRadius: "50%",
    display: "flex", alignItems: "center", justifyContent: "center",
    border: "2px solid #7d8fb3", background: "#eef3ff",
    fontSize: 22, fontWeight: 700, marginLeft: 24,
  };
  const partBtn = {
    border: "1px solid #888", borderRadius: 6,
    background: "#dfe6ef", padding: "10px 16px",
    fontWeight: 700, cursor: "pointer",
  };

  return (
    <main className="page-wrap">
      <h1 className="title" style={{ marginBottom: 12 }}>근육 만들기 – 요일 선택</h1>
      <div style={{ maxWidth: 940, margin: "0 auto" }}>
        {DAYS.map((d) => (
          <div key={d} style={rowWrap}>
            <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
              <div style={dayBadge}>{d}</div>
            </div>

            <div>
              <div style={{ marginBottom: 8, color: "#334", fontWeight: 600 }}>부위별 선택</div>
              <div style={{ display: "flex", gap: 10, flexWrap: "wrap" }}>
                {PARTS.map((p) => (
                  <button
                    key={p}
                    style={partBtn}
                    onClick={() => goto(`/training/${type}/days/${encodeURIComponent(d)}/${encodeURIComponent(p)}`)}
                  >
                    {p}
                  </button>
                ))}
              </div>
            </div>
          </div>
        ))}

        {/* 하단 시작 버튼 (원하면 동작 바꿔도 됨) */}
        <div style={{ display: "flex", justifyContent: "flex-end", padding: "16px 12px" }}>
          <button
            onClick={() => goto(`/training/${type}/days/${encodeURIComponent(DAYS[0])}/${encodeURIComponent(PARTS[0])}`)}
            style={{
              background: "#3e6acb", color: "white", border: "none",
              padding: "12px 28px", borderRadius: 8, fontSize: 18, fontWeight: 700
            }}
          >
            시작
          </button>
        </div>
      </div>
    </main>
  );
}
