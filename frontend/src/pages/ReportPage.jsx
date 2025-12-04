// src/pages/ReportPage.jsx
import React, { useEffect, useState } from "react";
import CalendarPage from "./CalendarPage";

export default function ReportPage() {
  // 로그인 상태 변화 시 강제 리렌더 (달력이 사용자별 데이터 참조할 수 있어서 유지)
  const [version, setVersion] = useState(0);

  useEffect(() => {
    const onLoginChange = () => setVersion(v => v + 1);
    window.addEventListener("login-change", onLoginChange);
    return () => window.removeEventListener("login-change", onLoginChange);
  }, []);

  return (
    <main className="page-wrap" key={version}>
      <h2 className="page-title">운동 달력</h2>
      {/* 달력만 표시 */}
      <CalendarPage inline />
    </main>
  );
}
