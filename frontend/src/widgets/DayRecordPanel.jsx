import React, { useEffect, useMemo, useState } from "react";
import { ALL_EXERCISES } from "../data/allExercises";

/** 날짜 하나를 클릭했을 때 뜨는 패널(모달대신 고정 패널) */
export default function DayRecordPanel({ dateYmd, initialChecked, onCancel, onSave }) {
  // 체크된 운동 ID 배열
  const [checked, setChecked] = useState(initialChecked);

  useEffect(() => {
    setChecked(initialChecked);
  }, [dateYmd, initialChecked]);

  // 파트별로 정렬된 목록
  const grouped = useMemo(() => {
    const byPart = {};
    for (const ex of ALL_EXERCISES) {
      if (!byPart[ex.part]) byPart[ex.part] = [];
      byPart[ex.part].push(ex);
    }
    // 파트 이름 순서 고정 (가슴/하체/어깨/등/팔/코어 등)
    const order = ["가슴","하체","어깨","등","팔","코어","전신","기타"];
    const keys = Object.keys(byPart).sort((a,b) => order.indexOf(a) - order.indexOf(b));
    return keys.map(k => ({ part: k, items: byPart[k] }));
  }, []);

  function toggle(id) {
    setChecked(prev => prev.includes(id) ? prev.filter(x => x !== id) : [...prev, id]);
  }

  function save() {
    onSave(dateYmd, checked);
  }

  return (
    <div className="panel-wrap">
      <div className="panel">
        <div className="panel-header">
          <div className="title">운동 기록 — {dateYmd}</div>
          <div className="spacer" />
          <button className="pill gray" onClick={onCancel}>닫기</button>
          <button className="pill primary" onClick={save}>저장</button>
        </div>

        <div className="hint">
          해당 날짜에 수행한 운동을 체크하면 저장돼. 저장 후 달력에는 <b>○</b>가 표시되고,
          아무것도 체크하지 않으면 <b>×</b>가 표시돼.
        </div>

        <div className="scroll">
          {grouped.map(group => (
            <div key={group.part} className="group">
              <div className="group-title">💪 {group.part}</div>
              <div className="list">
                {group.items.map(ex => {
                  const isOn = checked.includes(ex.id);
                  return (
                    <label key={ex.id} className={`row ${isOn ? "on" : ""}`}>
                      <input
                        type="checkbox"
                        checked={isOn}
                        onChange={() => toggle(ex.id)}
                      />
                      <span className="name">{ex.name}</span>
                    </label>
                  );
                })}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* 오버레이 클릭으로 닫히게 하려면 아래 주석 해제
      <div className="overlay" onClick={onCancel} />
      */}

      <style>{`
        .panel-wrap { position:fixed; inset:0; display:flex; align-items:flex-end; justify-content:center; z-index:50; }
        .panel { width:min(900px, 96vw); height:min(80vh, 720px); background:#fff; border:1px solid #e8e8e8; border-radius:14px; box-shadow:0 8px 30px rgba(0,0,0,0.12); margin:12px; display:flex; flex-direction:column; }
        .panel-header { display:flex; align-items:center; gap:8px; padding:14px 16px; border-bottom:1px solid #f0f0f0; }
        .title { font-size:16px; font-weight:700; }
        .spacer { flex:1; }
        .pill { padding:8px 12px; border-radius:999px; border:1px solid #ddd; background:#fff; }
        .pill.primary { background:#3b82f6; color:#fff; border-color:#3b82f6; }
        .pill.gray { background:#f6f7f9; }
        .hint { font-size:13px; color:#555; padding:10px 16px; border-bottom:1px solid #f7f7f7; }
        .scroll { padding:12px 16px; overflow:auto; }
        .group { margin-bottom:16px; }
        .group-title { font-weight:700; margin-bottom:8px; }
        .list { display:grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap:8px; }
        .row { display:flex; align-items:center; gap:10px; padding:8px 10px; border:1px solid #eee; border-radius:10px; }
        .row.on { background:#f5faff; border-color:#dbeafe; }
        .name { font-size:14px; }
        .overlay { position:fixed; inset:0; background:rgba(0,0,0,0.2); }
        @media (max-width:640px) { .list { grid-template-columns: 1fr; } }
      `}</style>
    </div>
  );
}
