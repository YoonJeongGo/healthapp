import React from "react";

/** 리어 델트 플라이 (shoulder) */
export default function RearDeltFly({ onSelect }) {
  const data = {
    id: "RearDeltFly",
    name: "리어 델트 플라이",
    part: "shoulder",

    desc: `자극부위: 후면 삼각근, 승모근
          호흡법: 팔을 벌릴 때 내쉰다.

          운동방법
          1. 상체를 45도 숙이고 덤벨을 들고 선다.
          2. 팔을 약간 굽힌 상태로 유지한다.
          3. 팔을 옆으로 벌리며 어깨 뒤쪽을 조인다.
          4. 후면 삼각근의 수축을 느끼며 1초간 유지한다.
          5. 천천히 원위치로 돌아온다.`,
              videoUrl: "https://www.youtube.com/embed/EA7u4Q_8HQ0",
  };
  return (
    <div className="row" style={{ background:"#f5f7fb", padding:10, cursor:"pointer" }}
         onClick={() => onSelect && onSelect(data)}>
      <strong>{data.name}</strong>
      <div style={{ fontSize:14, opacity:.8 }}>{data.sets}</div>
    </div>
  );
}
