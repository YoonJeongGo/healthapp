import React, { useEffect, useMemo, useState } from "react";
import { ALL_EXERCISES } from "../data/allExercises";
import { loadJSON, saveJSON, getCurrentUser } from "../utils/userStorage";

export default function CustomPage() {
  const [part, setPart] = useState("all");

  // ✅ 사용자별 선택 목록 (로그아웃 시 비우고, 로그인 시 재로딩)
  const [selected, setSelected] = useState(() => loadJSON("customSelected", []));

  useEffect(() => {
    const onLoginChange = () => {
      const uid = getCurrentUser();
      if (!uid) {
        setSelected([]); // 로그아웃: 메모리 상태 비우기
      } else {
        setSelected(loadJSON("customSelected", [])); // 로그인: 재로딩
      }
    };
    window.addEventListener("login-change", onLoginChange);
    return () => window.removeEventListener("login-change", onLoginChange);
  }, []);

  // 저장은 현재 로그인 사용자일 때만 동작(userStorage 내부 체크)
  useEffect(() => {
    saveJSON("customSelected", selected);
  }, [selected]);

  const parts = useMemo(() => ([
    { key: "all", label: "모두" },
    { key: "가슴", label: "가슴" },
    { key: "하체", label: "하체" },
    { key: "어깨", label: "어깨" },
    { key: "등",   label: "등" },
    { key: "팔",   label: "팔" },
    { key: "코어", label: "코어" },
  ]), []);

  const list = useMemo(() => {
    return ALL_EXERCISES.filter(ex => part === "all" ? true : ex.part === part);
  }, [part]);

  function toggle(id) {
    if (!getCurrentUser()) {
      alert("로그인 후 커스텀을 저장할 수 있어요.");
      return;
    }
    setSelected(prev => prev.includes(id) ? prev.filter(x => x !== id) : [...prev, id]);
  }

  return (
    <main className="page-wrap">
      <h2 className="page-title">커스텀 운동 선택</h2>

      <div className="filters" style={{ display:"flex", gap:8, marginBottom:12 }}>
        {parts.map(p => (
          <button
            key={p.key}
            className={`btn ${part === p.key ? "on" : ""}`}
            onClick={() => setPart(p.key)}
          >
            {p.label}
          </button>
        ))}
      </div>

      <div className="grid">
        {list.map(ex => {
          const on = selected.includes(ex.id);
          return (
            <label key={ex.id} className={`row ${on ? "on" : ""}`}>
              <input type="checkbox" checked={on} onChange={() => toggle(ex.id)} />
              <span>[{ex.part}] {ex.name}</span>
            </label>
          );
        })}
      </div>

      <style>{`
        .btn { padding:8px 12px; border:1px solid #ddd; border-radius:8px; background:#fff; }
        .btn.on { background:#e9f2ff; border-color:#cfe2ff; }
        .grid { display:grid; grid-template-columns: repeat(2, minmax(0,1fr)); gap:8px; }
        .row { border:1px solid #eee; border-radius:10px; padding:8px 10px; display:flex; gap:8px; }
        .row.on { background:#f5faff; border-color:#dbeafe; }
        @media (max-width:640px){ .grid { grid-template-columns: 1fr; } }
      `}</style>
    </main>
  );
}
