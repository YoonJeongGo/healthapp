import React from "react";

/** 스미스 머신 숄더 프레스 (shoulder) */
export default function SmithMachineShoulderPress({ onSelect }) {
  const data = {
    id: "SmithMachineShoulderPress",
    name: "스미스 머신 숄더 프레스",
    part: "shoulder",

    desc: `자극부위: 전면 삼각근, 삼두근
          호흡법: 내릴 때 들이마시고, 밀어올릴 때 내쉰다.

          운동방법
          1. 벤치를 세워 앉고 바가 어깨 높이에 오도록 조정한다.
          2. 손잡이를 어깨보다 약간 넓게 잡는다.
          3. 바를 천천히 머리 위로 밀어올린다.
          4. 상단에서 1초간 정지하며 수축 유지.
          5. 바를 천천히 어깨 높이까지 내린다.
          6. 정확한 자세로 8~12회 반복한다.`,
              videoUrl: "https://www.youtube.com/embed/ZB6xEJXJ7zE",
  };
  return (
    <div className="row" style={{ background:"#f5f7fb", padding:10, cursor:"pointer" }}
         onClick={() => onSelect && onSelect(data)}>
      <strong>{data.name}</strong>
      <div style={{ fontSize:14, opacity:.8 }}>{data.sets}</div>
    </div>
  );
}
