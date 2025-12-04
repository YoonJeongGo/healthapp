import React from "react";

/** 업라이트 로우 (shoulder) */
export default function UprightRow({ onSelect }) {
  const data = {
    id: "UprightRow",
    name: "업라이트 로우",
    part: "shoulder",

    desc: `자극부위: 측면 삼각근, 승모근
          호흡법: 끌어올릴 때 내쉰다.

          운동방법
          1. 바벨이나 EZ바를 허벅지 앞에 둔다.
          2. 팔꿈치를 옆으로 벌리며 바벨을 턱까지 끌어올린다.
          3. 팔꿈치가 손보다 항상 높게 유지되도록 한다.
          4. 정점에서 어깨의 수축을 느끼며 1초 정지.
          5. 천천히 원위치로 내린다.`,
              videoUrl: "https://www.youtube.com/embed/XeErfmGSwfE",
  };
  return (
    <div className="row" style={{ background:"#f5f7fb", padding:10, cursor:"pointer" }}
         onClick={() => onSelect && onSelect(data)}>
      <strong>{data.name}</strong>
      <div style={{ fontSize:14, opacity:.8 }}>{data.sets}</div>
    </div>
  );
}
