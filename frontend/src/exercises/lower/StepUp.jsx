import React from "react";

/** 스텝업 (lower) */
export default function StepUp({ onSelect }) {
  const data = {
    id: "StepUp",
    name: "스텝업",
    part: "lower",

    desc: `자극부위: 둔근, 대퇴사두근, 햄스트링
          호흡법: 올라갈 때 내쉰다.

          운동방법
          1. 안정된 박스나 벤치 앞에 선다.
          2. 한쪽 발을 올리고 몸 전체를 위로 올린다.
          3. 올라간 발의 뒤꿈치로 밀어올린다.
          4. 올라가서 둔근을 수축시킨다.
          5. 천천히 내려와 반대쪽으로 반복한다.`,
              videoUrl: "https://www.youtube.com/embed/RingB1N8LBk",
  };
  return (
    <div className="row" style={{ background:"#f5f7fb", padding:10, cursor:"pointer" }}
         onClick={() => onSelect && onSelect(data)}>
      <strong>{data.name}</strong>
      <div style={{ fontSize:14, opacity:.8 }}>{data.sets}</div>
    </div>
  );
}
