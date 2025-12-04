import React from "react";

/** 사이드 레터럴 레이즈 (shoulder) */
export default function SideLateralRaise({ onSelect }) {
  const data = {
    id: "SideLateralRaise",
    name: "사이드 레터럴 레이즈",
    part: "shoulder",

    desc:  `자극부위: 측면 삼각근
          호흡법: 팔을 올릴 때 내쉰다.

          운동방법
          1. 양손에 덤벨을 들고 팔을 옆으로 붙인다.
          2. 팔꿈치를 살짝 굽힌 상태로 유지한다.
          3. 어깨 높이까지 팔을 옆으로 천천히 올린다.
          4. 어깨가 수평이 되면 잠시 멈춘다.
          5. 천천히 원위치로 내린다.
          6. 반동 없이 부드럽게 반복한다.`,
              videoUrl: "https://www.youtube.com/embed/3VcKaXpzqRo",
  };
  return (
    <div className="row" style={{ background:"#f5f7fb", padding:10, cursor:"pointer" }}
         onClick={() => onSelect && onSelect(data)}>
      <strong>{data.name}</strong>
      <div style={{ fontSize:14, opacity:.8 }}>{data.sets}</div>
    </div>
  );
}
