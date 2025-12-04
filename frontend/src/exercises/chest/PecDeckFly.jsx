import React from "react";

/** 펙덱 플라이 (chest) */
export default function PecDeckFly({ onSelect }) {
  const data = {
    id: "PecDeckFly",
    name: "펙덱 플라이",
    part: "chest",

    desc: `자극부위: 대흉근 안쪽
          호흡법: 팔을 모을 때 내쉰다.

          운동방법
          1. 시트 높이를 조절하여 팔꿈치가 가슴 중앙선에 맞게 한다.
          2. 손잡이를 잡고 팔꿈치를 살짝 굽힌다.
          3. 양팔을 가슴 앞으로 천천히 모은다.
          4. 가슴 근육의 수축을 1초간 유지한다.
          5. 천천히 팔을 벌리며 원위치로 돌아간다.`,
              videoUrl: "https://www.youtube.com/embed/bo6ZlZ_qL48",
  };
  return (
    <div className="row" style={{ background:"#f5f7fb", padding:10, cursor:"pointer" }}
         onClick={() => onSelect && onSelect(data)}>
      <strong>{data.name}</strong>
      <div style={{ fontSize:14, opacity:.8 }}>{data.sets}</div>
    </div>
  );
}
