import React from "react";

/** 시티드 로우 (back) */
export default function SeatedRow({ onSelect }) {
  const data = {
    id: "SeatedRow",
    name: "시티드 로우",
    part: "back",

    desc: `자극부위: 광배근, 중부 승모근, 능형근
          호흡법: 당길 때 내쉰다.

          운동방법
          1. 케이블 머신에 앉아 발을 지지대에 올린다.
          2. 손잡이를 잡고 허리를 곧게 편다.
          3. 팔꿈치를 뒤로 당기며 손잡이를 복부 쪽으로 끌어온다.
          4. 어깨를 뒤로 모으며 등 수축을 1초 유지한다.
          5. 천천히 원위치로 돌아가며 등 근육의 늘어남을 느낀다.`,
              videoUrl: "https://www.youtube.com/embed/soliB2fXj9Y",
  };
  return (
    <div className="row" style={{ background:"#f5f7fb", padding:10, cursor:"pointer" }}
         onClick={() => onSelect && onSelect(data)}>
      <strong>{data.name}</strong>
      <div style={{ fontSize:14, opacity:.8 }}>{data.sets}</div>
    </div>
  );
}
