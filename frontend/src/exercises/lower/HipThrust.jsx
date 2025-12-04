import React from "react";

/** 힙 쓰러스트 (lower) */
export default function HipThrust({ onSelect }) {
  const data = {
    id: "HipThrust",
    name: "힙 쓰러스트",
    part: "lower",

    desc: `자극부위: 둔근, 햄스트링
          호흡법: 엉덩이를 올릴 때 내쉰다.

          운동방법
          1. 어깨를 벤치에 대고 무릎을 90도로 구부린다.
          2. 바벨을 골반 위에 올려놓는다.
          3. 복부에 긴장을 주며 엉덩이를 들어올린다.
          4. 어깨부터 무릎까지 일직선이 되게 만든다.
          5. 둔근을 강하게 조이면서 1초간 정지한다.
          6. 천천히 엉덩이를 내리며 반복한다.`,
              videoUrl: "https://www.youtube.com/embed/q5dF_qU4KmA",
  };
  return (
    <div className="row" style={{ background:"#f5f7fb", padding:10, cursor:"pointer" }}
         onClick={() => onSelect && onSelect(data)}>
      <strong>{data.name}</strong>
      <div style={{ fontSize:14, opacity:.8 }}>{data.sets}</div>
    </div>
  );
}
