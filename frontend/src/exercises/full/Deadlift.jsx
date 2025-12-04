import React from "react";

/** 데드리프트 (full) */
export default function Deadlift({ onSelect }) {
  const data = {
    id: "Deadlift",
    name: "데드리프트",
    part: "full",

    desc: `자극부위: 햄스트링, 둔근, 척추기립근, 승모근, 전완근
          호흡법: 바를 내릴 때 들이마시고, 들어올릴 때 내쉰다.

          운동방법
          1. 발을 어깨너비로 벌리고 바벨을 정강이 앞에 둔다.
          2. 허리를 곧게 펴고 엉덩이를 뒤로 빼며 바벨을 잡는다.
          3. 코어를 조이고 가슴을 들어 올린다.
          4. 무릎과 엉덩이를 동시에 펴며 바벨을 들어올린다.
          5. 완전히 선 상태에서 둔근을 조인다.
          6. 허리를 말지 않게 천천히 내린다.`,
              videoUrl: "https://www.youtube.com/embed/EBjYQeeBI-0",
  };
  return (
    <div className="row" style={{ background:"#f5f7fb", padding:10, cursor:"pointer" }}
         onClick={() => onSelect && onSelect(data)}>
      <strong>{data.name}</strong>
      <div style={{ fontSize:14, opacity:.8 }}>{data.sets}</div>
    </div>
  );
}
