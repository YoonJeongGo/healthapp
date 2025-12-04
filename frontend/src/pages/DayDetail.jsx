// src/pages/DayDetail.jsx
import React, { useMemo } from "react";
import { ALL_EXERCISES } from "../data/allExercises";

export default function DayDetail({ push, type, day, part }) {
  const list = useMemo(() => {
    // part(가슴/하체/어깨/등/팔/전신) 기준으로 필터
    const p = String(part || "").trim();
    if (!p) return [];
    return (ALL_EXERCISES || []).filter(e => e?.part === p).map(e => e.name);
  }, [part]);

  const back = () => {
    if (typeof push === "function") return push(`/training/${type}/days`);
    window.history.back(); window.dispatchEvent(new Event("route-change"));
  };

  return (
    <main className="page-wrap">
      <h1 className="title">{day}요일 – {part}</h1>

      {list.length === 0 ? (
        <p>해당 부위의 등록된 운동이 없습니다.</p>
      ) : (
        <ul className="list">
          {list.map((name) => (
            <li key={name} className="card">
              <div className="card-title">{name}</div>
              {/* TODO: 여기서 세트 구성/추가 버튼 연결 */}
            </li>
          ))}
        </ul>
      )}

      <div style={{ marginTop: 16 }}>
        <button className="link" onClick={back}>← 요일·부위 다시 선택</button>
      </div>
    </main>
  );
}
