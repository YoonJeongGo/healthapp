import React from "react";

/** 케이블 크로스오버 (chest) */
export default function CableCrossover({ onSelect }) {
  const data = {
    id: "CableCrossover",
    name: "케이블 크로스오버",
    part: "chest",

    desc: `자극부위: 대흉근 안쪽, 하부
          호흡법: 팔을 모을 때 내쉰다.

          운동방법
          1. 케이블을 잡고 양팔을 벌린 자세로 선다.
          2. 상체를 약간 앞으로 기울인다.
          3. 팔꿈치를 약간 굽히고 원호를 그리며 가슴 중앙으로 모은다.
          4. 팔이 닿기 전 수축을 1초 유지한다.
          5. 천천히 팔을 벌려 원위치로 돌아온다.`,
              videoUrl: "https://www.youtube.com/embed/WQOspGSpWac",
  };
  return (
    <div className="row" style={{ background:"#f5f7fb", padding:10, cursor:"pointer" }}
         onClick={() => onSelect && onSelect(data)}>
      <strong>{data.name}</strong>
      <div style={{ fontSize:14, opacity:.8 }}>{data.sets}</div>
    </div>
  );
}
