import React, { useMemo, useState, useEffect } from "react";
import DayRecordPanel from "../widgets/DayRecordPanel";
import { loadJSON, saveJSON, getCurrentUser } from "../utils/userStorage";

export default function CalendarPage({ inline = false }) {
  const today = useMemo(() => new Date(), []);
  const [year, setYear] = useState(today.getFullYear());
  const [month, setMonth] = useState(today.getMonth());
  const [records, setRecords] = useState(() => loadJSON("exerciseRecords", {}));
  const [selectedDate, setSelectedDate] = useState(null);
  const [panelOpen, setPanelOpen] = useState(false);

  // 로그인/로그아웃 시 상태 초기화 & 재로딩
  useEffect(() => {
    const onLoginChange = () => {
      const uid = getCurrentUser();
      if (!uid) {
        // 로그아웃: 메모리 상태 비우기
        setRecords({});
        setSelectedDate(null);
        setPanelOpen(false);
      } else {
        // 로그인: 사용자 저장소에서 재로딩
        setRecords(loadJSON("exerciseRecords", {}));
      }
    };
    window.addEventListener("login-change", onLoginChange);
    return () => window.removeEventListener("login-change", onLoginChange);
  }, []);

  // 저장: 현재 로그인 사용자일 때만 저장됨 (userStorage에서 체크)
  useEffect(() => {
    saveJSON("exerciseRecords", records);
  }, [records]);

  const firstDay = new Date(year, month, 1);
  const startWeekday = firstDay.getDay();
  const daysInMonth = new Date(year, month + 1, 0).getDate();

  const cells = [];
  for (let i = 0; i < startWeekday; i++) cells.push(null);
  for (let d = 1; d <= daysInMonth; d++) cells.push(new Date(year, month, d));

  const monthLabel = `${year}년 ${month + 1}월`;

  function openDayPanel(dateObj) {
    // 로그인 안 되어있으면 기록 패널 열지 않기
    if (!getCurrentUser()) return alert("로그인 후 기록할 수 있어요.");
    setSelectedDate(toYmd(dateObj));
    setPanelOpen(true);
  }
  function onSaveDay(ymd, checkedIds) {
    setRecords(prev => ({ ...prev, [ymd]: checkedIds }));
    setPanelOpen(false);
  }
  function markFor(dateObj) {
    const ymd = toYmd(dateObj);
    const arr = records[ymd];
    if (Array.isArray(arr) && arr.length > 0) return "○";
    return "×";
  }
  function prevMonth() {
    const d = new Date(year, month - 1, 1);
    setYear(d.getFullYear()); setMonth(d.getMonth());
  }
  function nextMonth() {
    const d = new Date(year, month + 1, 1);
    setYear(d.getFullYear()); setMonth(d.getMonth());
  }

  return (
    <section className={inline ? "card" : "page-wrap"}>
      {!inline ? <h2 className="page-title">운동 달력</h2> : <div className="card-title">운동 달력</div>}

      <div className="calendar-nav">
        <button className="btn" onClick={prevMonth}>이전</button>
        <div className="month-label">{monthLabel}</div>
        <button className="btn" onClick={nextMonth}>다음</button>
      </div>

      <div className="calendar-grid calendar-header">
        {["일","월","화","수","목","금","토"].map(w => (
          <div key={w} className="cell head">{w}</div>
        ))}
      </div>

      <div className="calendar-grid">
        {cells.map((dateObj, idx) => {
          if (!dateObj) return <div key={idx} className="cell empty" />;
          const ymd = toYmd(dateObj);
          const isToday = ymd === toYmd(today);
          return (
            <button
              key={idx}
              className={`cell day ${isToday ? "today" : ""}`}
              onClick={() => openDayPanel(dateObj)}
              title={`${ymd} 기록 보기/편집`}
            >
              <div className="date-num">{dateObj.getDate()}</div>
              <div className={`mark ${records[ymd]?.length ? "ok" : "no"}`}>
                {markFor(dateObj)}
              </div>
            </button>
          );
        })}
      </div>

      {panelOpen && selectedDate && (
        <DayRecordPanel
          dateYmd={selectedDate}
          initialChecked={records[selectedDate] || []}
          onCancel={() => setPanelOpen(false)}
          onSave={onSaveDay}
        />
      )}

      <style>{`
        .calendar-nav { display:flex; align-items:center; gap:12px; margin-bottom:12px; }
        .month-label { font-weight:600; font-size:18px; flex:1; text-align:center; }
        .btn { padding:8px 12px; border:1px solid #ddd; border-radius:8px; background:#fff; }
        .calendar-grid { display:grid; grid-template-columns: repeat(7, 1fr); gap:8px; }
        .calendar-header { margin-bottom:6px; }
        .cell { border:1px solid #eee; border-radius:10px; padding:8px; min-height:72px; background:#fff; }
        .cell.head { font-weight:700; text-align:center; background:#f8f9fb; }
        .cell.empty { background:transparent; border:none; }
        .cell.day { text-align:left; cursor:pointer; display:flex; flex-direction:column; justify-content:space-between; }
        .cell.day.today { outline:2px solid #66a3ff; }
        .date-num { font-weight:600; }
        .mark { font-size:18px; align-self:flex-end; }
        .mark.ok { color:#2e7d32; } .mark.no { color:#d32f2f; }
      `}</style>
    </section>
  );
}

function toYmd(d) {
  const yyyy = d.getFullYear();
  const mm = String(d.getMonth() + 1).padStart(2, "0");
  const dd = String(d.getDate()).padStart(2, "0");
  return `${yyyy}-${mm}-${dd}`;
}
