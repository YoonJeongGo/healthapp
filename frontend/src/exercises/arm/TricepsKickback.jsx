import React from "react";

/** 트라이셉스 킥백 (arm) */
export default function TricepsKickback({ onSelect }) {
  const data = {
    id: "TricepsKickback",
    name: "트라이셉스 킥백",
    part: "arm",

    desc: `자극부위: 상완삼두근
          호흡법: 팔을 펴며 뒤로 밀 때 내쉰다.

          운동방법
          1. 벤치에 한쪽 무릎과 손을 올리고 상체를 숙인다.
          2. 반대 손에 덤벨을 들고 팔꿈치를 90도로 구부린다.
          3. 팔꿈치를 고정한 채 팔을 뒤로 펴 삼두를 수축시킨다.
          4. 천천히 원위치로 돌아온다.
          5. 좌우 번갈아가며 수행한다.`,
              videoUrl: "https://www.youtube.com/embed/vB5OHsJ3EME",
  };
  return (
    <div className="row" style={{ background:"#f5f7fb", padding:10, cursor:"pointer" }}
         onClick={() => onSelect && onSelect(data)}>
      <strong>{data.name}</strong>
      <div style={{ fontSize:14, opacity:.8 }}>{data.sets}</div>
    </div>
  );
}
