import React from "react";

/** 케이블 레터럴 레이즈 (shoulder) */
export default function CableLateralRaise({ onSelect }) {
  const data = {
    id: "CableLateralRaise",
    name: "케이블 레터럴 레이즈",
    part: "shoulder",

    desc: `자극부위: 측면 삼각근
          호흡법: 올릴 때 내쉰다.

          운동방법
          1. 케이블 손잡이를 잡고 기계 옆에 선다.
          2. 팔을 약간 굽히고 옆으로 들어올린다.
          3. 어깨 높이에서 1초 정지한다.
          4. 천천히 원위치로 돌아온다.
          5. 몸의 중심을 고정하고 반동 없이 수행한다.`,
              videoUrl: "https://www.youtube.com/embed/pLqbtTgDMCY",
  };
  return (
    <div className="row" style={{ background:"#f5f7fb", padding:10, cursor:"pointer" }}
         onClick={() => onSelect && onSelect(data)}>
      <strong>{data.name}</strong>
      <div style={{ fontSize:14, opacity:.8 }}>{data.sets}</div>
    </div>
  );
}
