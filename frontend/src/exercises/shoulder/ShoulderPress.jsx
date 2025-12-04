import React from "react";

/** 숄더 프레스 (shoulder) */
export default function ShoulderPress({ onSelect }) {
  const data = {
    id: "ShoulderPress",
    name: "숄더 프레스",
    part: "shoulder",

    desc: `자극부위: 전면 삼각근, 측면 삼각근, 삼두근
          호흡법: 내릴 때 들이마시고, 밀어올릴 때 내쉰다.

          운동방법
          1. 바벨 또는 덤벨을 어깨 높이로 든다.
          2. 허리를 곧게 펴고 코어에 긴장을 준다.
          3. 팔꿈치를 몸 앞쪽으로 살짝 모은다.
          4. 머리 위로 수직으로 천천히 밀어올린다.
          5. 팔을 완전히 펴지 말고 어깨의 긴장을 유지한다.
          6. 천천히 원위치로 내리며 반복한다.`,
              videoUrl: "https://www.youtube.com/embed/qEwKCR5JCog",
  };
  return (
    <div className="row" style={{ background:"#f5f7fb", padding:10, cursor:"pointer" }}
         onClick={() => onSelect && onSelect(data)}>
      <strong>{data.name}</strong>
      <div style={{ fontSize:14, opacity:.8 }}>{data.sets}</div>
    </div>
  );
}
