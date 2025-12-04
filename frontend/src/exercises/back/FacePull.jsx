import React from "react";

/** 페이스 풀 (back) */
export default function FacePull({ onSelect }) {
  const data = {
    id: "FacePull",
    name: "페이스 풀",
    part: "back",

    desc: `자극부위: 후면 삼각근, 상부 승모근, 능형근
          호흡법: 당길 때 내쉰다.

          운동방법
          1. 케이블 머신에 로프를 연결하고 얼굴 높이에 세팅한다.
          2. 손바닥이 아래를 향하도록 로프를 잡는다.
          3. 팔꿈치를 벌리며 얼굴 쪽으로 로프를 당긴다.
          4. 손이 귀 옆으로 오게 하며 어깨를 뒤로 모은다.
          5. 어깨 후면의 수축을 1초 유지한다.
          6. 천천히 원위치로 돌아간다.`,
              videoUrl: "https://www.youtube.com/embed/-MODnZdnmAQ",
  };
  return (
    <div className="row" style={{ background:"#f5f7fb", padding:10, cursor:"pointer" }}
         onClick={() => onSelect && onSelect(data)}>
      <strong>{data.name}</strong>
      <div style={{ fontSize:14, opacity:.8 }}>{data.sets}</div>
    </div>
  );
}
