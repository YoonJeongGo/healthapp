import React from "react";

/** 데드리프트 (full) */
export default function Deadlift({ onSelect }) {
  const data = {
    id: "Deadlift",
    name: "데드리프트",
    part: "full",

    desc: "데드리프트 운동 설명을 입력하세요.",
  };
  return (
    <div className="row" style={{ background:"#f5f7fb", padding:10, cursor:"pointer" }}
         onClick={() => onSelect && onSelect(data)}>
      <strong>{data.name}</strong>
      <div style={{ fontSize:14, opacity:.8 }}>{data.sets}</div>
    </div>
  );
}
