import React from "react";

/** 케이블 로우 (back) */
export default function CableRow({ onSelect }) {
  const data = {
    id: "CableRow",
    name: "케이블 로우",
    part: "back",

    desc: `자극부위: 광배근, 능형근, 중·하부 승모근
          호흡법: 당길 때 내쉰다.

          운동방법
          1. 시티드 케이블 머신에 앉아 손잡이를 잡는다.
          2. 허리를 곧게 펴고 가슴을 내민다.
          3. 팔꿈치를 뒤로 당기며 손잡이를 복부 쪽으로 끌어온다.
          4. 어깨를 뒤로 모으며 등 근육을 조인다.
          5. 팔을 완전히 펴지 않고 천천히 원위치로 돌아간다.
          6. 상체가 흔들리지 않게 고정하며 수행한다.`,
              videoUrl: "https://www.youtube.com/embed/mHinZigCQJo",
  };
  return (
    <div className="row" style={{ background:"#f5f7fb", padding:10, cursor:"pointer" }}
         onClick={() => onSelect && onSelect(data)}>
      <strong>{data.name}</strong>
      <div style={{ fontSize:14, opacity:.8 }}>{data.sets}</div>
    </div>
  );
}
