import React from "react";

/** 체스트 프레스 머신 (chest) */
export default function ChestPressMachine({ onSelect }) {
  const data = {
    id: "ChestPressMachine",
    name: "체스트 프레스 머신",
    part: "chest",

    desc: `자극부위: 대흉근 전체
          호흡법: 밀 때 내쉰다.

          운동방법
          1. 기계 좌석을 조정하여 손잡이가 가슴 중앙에 오도록 한다.
          2. 손잡이를 잡고 견갑골을 모은 상태에서 가슴을 편다.
          3. 팔을 펴며 손잡이를 밀어낸다.
          4. 완전히 펴지 말고 가슴 긴장을 유지한다.
          5. 천천히 원위치로 돌아온다.
          6. 일정한 속도로 10~15회 반복한다.`,
              videoUrl: "https://www.youtube.com/embed/nbuBu00A7yY",
  };
  return (
    <div className="row" style={{ background:"#f5f7fb", padding:10, cursor:"pointer" }}
         onClick={() => onSelect && onSelect(data)}>
      <strong>{data.name}</strong>
      <div style={{ fontSize:14, opacity:.8 }}>{data.sets}</div>
    </div>
  );
}
