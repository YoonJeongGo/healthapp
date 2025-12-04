import React from "react";

/** 푸쉬업 (chest) */
export default function PushUp({ onSelect }) {
  const data = {
    id: "PushUp",
    name: "푸쉬업",
    part: "chest",

    desc: `자극부위: 대흉근, 삼두, 전면 삼각근
          호흡법: 내릴 때 들이마시고, 밀어올릴 때 내쉰다.

          운동방법
          1. 어깨너비보다 손을 약간 넓게 두고 팔을 펴서 몸을 지탱한다.
          2. 발끝으로 균형을 잡고 몸을 일직선으로 유지한다.
          3. 팔꿈치를 굽혀 가슴이 바닥에 닿을 듯 내려간다.
          4. 대흉근의 힘으로 몸을 밀어올린다.
          5. 가슴 수축을 유지하며 천천히 반복한다.`,
              videoUrl: "https://www.youtube.com/embed/-_DUjHxgmWk",
  };
  return (
    <div className="row" style={{ background:"#f5f7fb", padding:10, cursor:"pointer" }}
         onClick={() => onSelect && onSelect(data)}>
      <strong>{data.name}</strong>
      <div style={{ fontSize:14, opacity:.8 }}>{data.sets}</div>
    </div>
  );
}
