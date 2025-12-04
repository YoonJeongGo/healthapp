import React, { useMemo, useState, useEffect } from "react";

/** 요일/부위 선택 화면 (모든 카테고리에서 동일 UI) */
export default function ProgramPlanner({ push, mode }) {
  // mode: "hypertrophy" | "endurance" | "strength" | "sculpt"
  const days = useMemo(() => (["월","화","수","목","금","토"]), []);
  const parts = useMemo(() => (["가슴","하체","어깨","등","팔","전신"]), []);

  // 기존 저장된 선택 불러오기
  const [selected, setSelected] = useState(() => {
    const raw = localStorage.getItem("trainingPlan.mapping");
    try { return raw ? JSON.parse(raw) : {}; } catch { return {}; }
  });

  useEffect(() => {
    // 현재 모드 저장
    localStorage.setItem("trainingPlan.mode", mode);
  }, [mode]);

  const choose = (day, part) => {
    setSelected(prev => {
      const next = { ...prev, [day]: part };
      localStorage.setItem("trainingPlan.mapping", JSON.stringify(next));
      return next;
    });
  };

  const start = () => {
    // 최소 1개 이상 선택했는지 체크(원하면 조건 강화 가능)
    if (Object.keys(selected).length === 0) {
      alert("하루 이상 부위를 선택해주세요.");
      return;
    }
    push("/training/plan"); // 다음 화면으로
  };

  return (
    <main className="page-wrap">
      <h2 className="page-title">
        {titleByMode(mode)} <span className="hint" style={{fontWeight:400}}>— 요일별 부위 선택</span>
      </h2>

      <div className="plan-wrap">
        {days.map((d, idx) => (
          <div key={d} className="day-row">
            <div className="day-circle">{d}</div>
            <div className="day-content">
              <div className="day-label">부위별 선택</div>
              <div className="part-buttons">
                {parts.map(p => {
                  const active = selected[d] === p;
                  return (
                    <button
                      key={p}
                      type="button"
                      className={`part-btn ${active ? "active" : ""}`}
                      onClick={() => choose(d, p)}
                    >
                      {p}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="plan-actions">
        <button className="start-btn" onClick={start}>시작</button>
      </div>
    </main>
  );
}

function titleByMode(mode){
  switch (mode){
    case "hypertrophy": return "근육 만들기";
    case "endurance":   return "근지구력 UP";
    case "strength":    return "근력 증가";
    case "sculpt":      return "바디 스컬프팅";
    default: return "훈련";
  }
}
