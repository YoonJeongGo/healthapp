// src/pages/TrainingPage.jsx
import React from "react";

export default function TrainingPage({ push }) {
  const goto = (to) => {
    if (typeof push === "function") return push(to);
    window.history.pushState({}, "", to);
    window.scrollTo(0, 0);
    window.dispatchEvent(new Event("route-change"));
  };

  const items = [
    { key: "hypertrophy", label: "근육 만들기",   to: "/training/hypertrophy/days" },
    { key: "endurance",   label: "근지구력 UP",   to: "/training/endurance/days" },
    { key: "strength",    label: "근력 증가",     to: "/training/strength/days" },
    { key: "sculpt",      label: "바디 스컬프팅", to: "/training/sculpt/days" },
  ];

  return (
    <main className="page-wrap">
      <h2 className="page-title">훈련 메인</h2>
      <div className="panel-stack">
        {items.map(it => (
          <button
            key={it.key}
            className="panel-btn green"
            onClick={() => goto(it.to)}
          >
            {it.label}
          </button>
        ))}
      </div>
    </main>
  );
}
