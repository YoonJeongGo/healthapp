import React from "react";

/** 스텝업 투 니레이즈 (full) */
export default function StepUpToKneeRaise({ onSelect }) {
  const data = {
    id: "StepUpToKneeRaise",
    name: "스텝업 투 니레이즈",
    part: "full",

    desc: `자극부위: 둔근, 대퇴사두근, 복근
          호흡법: 올라가며 내쉰다.

          운동방법
          1. 한쪽 발을 박스나 벤치 위에 올린다.
          2. 올라서면서 반대쪽 무릎을 높이 들어올린다.
          3. 중심을 유지하며 천천히 내려온다.
          4. 좌우 번갈아 반복한다.
          5. 밸런스와 하체 근력을 함께 강화한다.`,
              videoUrl: "https://www.youtube.com/embed/ZLyc4I_9xp4",
  };
  return (
    <div className="row" style={{ background:"#f5f7fb", padding:10, cursor:"pointer" }}
         onClick={() => onSelect && onSelect(data)}>
      <strong>{data.name}</strong>
      <div style={{ fontSize:14, opacity:.8 }}>{data.sets}</div>
    </div>
  );
}
