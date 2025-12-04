import React from "react";

/** 트라이셉스 푸쉬다운 (arm) */
export default function TricepsPushdown({ onSelect }) {
  const data = {
    id: "TricepsPushdown",
    name: "트라이셉스 푸쉬다운",
    part: "arm",
    desc: `자극부위: 상완삼두근 (triceps brachii)
          호흡법: 밀 때 내쉰다.

          운동방법
          1. 케이블 머신의 바를 오버그립으로 잡는다.
          2. 팔꿈치를 옆구리에 고정한 채 아래로 눌러준다.
          3. 팔이 완전히 펴질 때까지 밀어내며 삼두를 수축시킨다.
          4. 천천히 원위치로 돌아온다.
          5. 상체가 흔들리지 않게 고정한다.`,
              videoUrl: "https://www.youtube.com/embed/vB5OHsJ3EME",
  };
  return (
    <div className="row" style={{ background:"#f5f7fb", padding:10, cursor:"pointer" }}
         onClick={() => onSelect && onSelect(data)}>
      <strong>{data.name}</strong>
      <div style={{ fontSize:14, opacity:.8 }}>{data.sets}</div>
    </div>
  );
}
