import React from "react";

export default function PlanOverview({ push }) {
  const mapping = readMapping();   // { "월":"하체", ... }
  const days = ["월","화","수","목","금","토"];

  const gotoDay = (day) => push(`/training/plan/day/${day}`);

  return (
    <main className="page-wrap">
      <h2 className="page-title">이번 주 계획</h2>

      <div className="overview-list">
        {days.map(d => (
          <button key={d} className="overview-item" onClick={() => gotoDay(d)}>
            <div className="day-circle sm">{d}</div>
            <div className="overview-content">
              <div className="overview-title">{mapping[d] ? mapping[d] : "미선택"}</div>
              <div className="hint">{mapping[d] ? `선택된 부위: ${mapping[d]}` : "이 날은 아직 선택하지 않았습니다."}</div>
            </div>
          </button>
        ))}
      </div>
    </main>
  );
}

function readMapping(){
  try {
    const raw = localStorage.getItem("trainingPlan.mapping");
    return raw ? JSON.parse(raw) : {};
  } catch { return {}; }
}
