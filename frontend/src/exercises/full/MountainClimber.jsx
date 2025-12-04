import React from "react";

/** 마운틴 클라이머 (full) */
export default function MountainClimber({ onSelect }) {
  const data = {
    id: "MountainClimber",
    name: "마운틴 클라이머",
    part: "full",

    desc: `자극부위: 복부, 어깨, 허벅지, 둔근
          호흡법: 빠르게 리듬을 타며 자연스럽게 호흡한다.

          운동방법
          1. 푸쉬업 자세에서 코어를 조인다.
          2. 한쪽 무릎을 가슴 쪽으로 빠르게 당긴다.
          3. 반대쪽 다리를 교대로 반복한다.
          4. 상체를 고정하고 하체만 움직인다.
          5. 빠른 속도로 20~40초간 지속한다.`,
              videoUrl: "https://www.youtube.com/embed/4iea1bMeyDc",
  };
  return (
    <div className="row" style={{ background:"#f5f7fb", padding:10, cursor:"pointer" }}
         onClick={() => onSelect && onSelect(data)}>
      <strong>{data.name}</strong>
      <div style={{ fontSize:14, opacity:.8 }}>{data.sets}</div>
    </div>
  );
}
