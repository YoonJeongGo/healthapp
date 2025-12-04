import React from "react";

/** 스쿼트 (lower) */
export default function Squat({ onSelect }) {
  const data = {
    id: "Squat",
    name: "스쿼트",
    part: "lower",

    desc: `자극부위: 대퇴사두근, 둔근, 햄스트링, 코어
          호흡법: 내려갈 때 들이마시고, 올라올 때 내쉰다.

          운동방법
          1. 발을 어깨너비로 벌리고 서서 가슴을 펴고 복부에 긴장을 준다.
          2. 엉덩이를 뒤로 빼며 무릎을 굽혀 천천히 앉는다.
          3. 허리가 말리지 않도록 척추 중립을 유지한다.
          4. 허벅지가 지면과 평행할 때까지 내려간다.
          5. 발뒤꿈치로 바닥을 밀며 일어난다.
          6. 무릎이 안쪽으로 모이지 않게 유지하며 반복한다.`,
              videoUrl: "https://www.youtube.com/embed/MWjKQGoNW0U",
  };
  return (
    <div className="row" style={{ background:"#f5f7fb", padding:10, cursor:"pointer" }}
         onClick={() => onSelect && onSelect(data)}>
      <strong>{data.name}</strong>
      <div style={{ fontSize:14, opacity:.8 }}>{data.sets}</div>
    </div>
  );
}
