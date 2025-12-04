import React from "react";

/** 컨센트레이션 컬 (arm) */
export default function ConcentrationCurl({ onSelect }) {
  const data = {
    id: "ConcentrationCurl",
    name: "컨센트레이션 컬",
    part: "arm",

    desc: `자극부위: 상완이두근
          호흡법: 덤벨을 들어올릴 때 내쉰다.

          운동방법
          1. 벤치에 앉아 상체를 약간 숙이고 팔꿈치를 허벅지 안쪽에 고정한다.
          2. 덤벨을 천천히 어깨 쪽으로 들어올린다.
          3. 이두근의 수축을 느끼며 1초간 유지한다.
          4. 천천히 내리며 긴장을 유지한다.
          5. 한쪽씩 번갈아 수행한다.`,
              videoUrl: "https://www.youtube.com/embed/soxrZlIl35U",
  };
  return (
    <div className="row" style={{ background:"#f5f7fb", padding:10, cursor:"pointer" }}
         onClick={() => onSelect && onSelect(data)}>
      <strong>{data.name}</strong>
      <div style={{ fontSize:14, opacity:.8 }}>{data.sets}</div>
    </div>
  );
}
