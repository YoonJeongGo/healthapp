// src/pages/CustomPage.jsx
import React, { useMemo, useState } from "react";
import { ALL_EXERCISES } from "../data/allExercises";

/** 커스텀: 운동 선택 화면 */
export default function CustomPage({ push }) {
  const [part, setPart] = useState("all");
  const [selected, setSelected] = useState(() => {
    try {
      const raw = localStorage.getItem("customSelected");
      return raw ? JSON.parse(raw) : [];
    } catch {
      return [];
    }
  });

  const parts = [
    { key: "all", label: "모두" },
    { key: "가슴", label: "가슴" },
    { key: "하체", label: "하체" },
    { key: "어깨", label: "어깨" },
    { key: "등",   label: "등" },
    { key: "팔",   label: "팔" },
    { key: "전신", label: "전신" },
  ];

  const list = useMemo(
    () => (part === "all" ? ALL_EXERCISES : ALL_EXERCISES.filter(e => e.part === part)),
    [part]
  );

  const toggle = (id) => {
    setSelected((prev) =>
      prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]
    );
  };

  const start = () => {
    if (!selected.length) return alert("운동을 하나 이상 선택하세요.");
    // 선택 저장 후 세트 구성 화면으로 이동
    localStorage.setItem("customSelected", JSON.stringify(selected));
    if (typeof push === "function") {
      push("/custom/set");              // ← App의 라우터 사용 (권장)
    } else {
      window.history.pushState({}, "", "/custom/set"); // 폴백
      window.dispatchEvent(new PopStateEvent("popstate"));
    }
    window.scrollTo(0, 0);
  };

  return (
    <main className="page-wrap">
      <h2 className="page-title">커스텀(Custom)</h2>

      {/* 부위 필터 */}
      <div className="part-buttons" style={{ marginBottom: 14 }}>
        {parts.map((p) => (
          <button
            key={p.key}
            className={`part-btn ${part === p.key ? "active" : ""}`}
            onClick={() => setPart(p.key)}
          >
            {p.label}
          </button>
        ))}
      </div>

      {/* 운동 선택 리스트 */}
      <div className="plan-wrap" style={{ padding: 12, borderRadius: 12, background: "#eef3fb" }}>
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fill,minmax(220px,1fr))",
            gap: 10,
          }}
        >
          {list.map((ex) => {
            const isOn = selected.includes(ex.id);
            return (
              <button
                key={ex.id}
                onClick={() => toggle(ex.id)}
                title={ex.part}
                style={{
                  textAlign: "left",
                  padding: "12px 14px",
                  borderRadius: 10,
                  border: `2px solid ${isOn ? "#5b8def" : "rgba(0,0,0,.12)"}`,
                  background: "#fff",
                  fontWeight: 700,
                  boxShadow: isOn ? "0 6px 16px rgba(0,0,0,.08)" : "none",
                  cursor: "pointer",
                }}
              >
                <div style={{ fontSize: 12, opacity: 0.7, marginBottom: 6 }}>
                  {ex.part}
                </div>
                <div>{ex.name}</div>
              </button>
            );
          })}
        </div>

        {/* 하단 바 */}
        <div
          style={{
            marginTop: 16,
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            gap: 12,
          }}
        >
          <div className="hint">
            선택된 운동: <strong>{selected.length}</strong>개
          </div>
          <button
            onClick={start}
            disabled={selected.length === 0}
            style={{
              minWidth: 160,
              height: 42,
              borderRadius: 10,
              border: "2px solid #111",
              background: "#fff",
              color: "#111",
              fontWeight: 900,
              cursor: selected.length ? "pointer" : "not-allowed",
              opacity: selected.length ? 1 : 0.5,
            }}
          >
            + 시작
          </button>
        </div>
      </div>
    </main>
  );
}
