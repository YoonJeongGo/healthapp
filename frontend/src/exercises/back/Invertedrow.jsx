import React from "react";

/** 하이퍼익스텐션 (back) */
export default function Hyperextension({ onSelect }) {
  const data = {
    id: "Invertedrow",
    name: "인버티드 로우",
    part: "back",

    desc: `자극부위: 광배근, 능형근, 후면 삼각근, 이두근
          호흡법: 몸을 당길 때 내쉰다.

          운동방법
          1. 스미스 머신 또는 고정된 바를 허리 높이에 세팅한다.
          2. 바 아래에 누워 손바닥이 자신을 향하도록 잡는다.
          3. 몸을 일직선으로 유지하며 복부에 힘을 준다.
          4. 가슴을 바에 닿을 듯 끌어올리며 등 근육을 수축한다.
          5. 팔이 완전히 펴지기 전까지 천천히 내려간다.
          6. 등으로 당긴다는 느낌으로 반복한다.`,
              videoUrl: "https://www.youtube.com/embed/DWHLHUjitRA",
  };
  return (
    <div className="row" style={{ background:"#f5f7fb", padding:10, cursor:"pointer" }}
         onClick={() => onSelect && onSelect(data)}>
      <strong>{data.name}</strong>
      <div style={{ fontSize:14, opacity:.8 }}>{data.sets}</div>
    </div>
  );
}
