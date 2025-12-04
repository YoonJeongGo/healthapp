import React from "react";

/** 레그 익스텐션 (lower) */
export default function LegExtension({ onSelect }) {
  const data = {
    id: "LegExtension",
    name: "레그 익스텐션",
    part: "lower",

    desc: `자극부위: 대퇴사두근
          호흡법: 다리를 올릴 때 내쉰다.

          운동방법
          1. 기계에 앉아 무릎이 기계 축과 일직선이 되도록 맞춘다.
          2. 패드를 발목 위에 걸친다.
          3. 허리를 등판에 붙이고 다리를 수직으로 들어올린다.
          4. 대퇴사두근의 수축을 1초간 유지한다.
          5. 천천히 다리를 내린다.
          6. 반동 없이 일정한 속도로 반복한다.`,
              videoUrl: "https://www.youtube.com/embed/mS9iwXhycJI",
  };
  return (
    <div className="row" style={{ background:"#f5f7fb", padding:10, cursor:"pointer" }}
         onClick={() => onSelect && onSelect(data)}>
      <strong>{data.name}</strong>
      <div style={{ fontSize:14, opacity:.8 }}>{data.sets}</div>
    </div>
  );
}
