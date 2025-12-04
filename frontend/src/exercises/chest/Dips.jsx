import React from "react";

/** 딥스 (chest) */
export default function Dips({ onSelect }) {
  const data = {
    id: "Dips",
    name: "딥스",
    part: "chest",

    desc: `자극부위: 하부 대흉근, 삼두근
          호흡법: 내려갈 때 들이마시고, 올라올 때 내쉰다.

          운동방법
          1. 평행봉을 잡고 팔을 완전히 펴 몸을 지탱한다.
          2. 상체를 약간 앞으로 기울인다.
          3. 팔꿈치를 굽히며 천천히 몸을 내린다.
          4. 가슴 하부에 자극이 느껴질 때까지 내려간다.
          5. 팔을 펴며 몸을 밀어올린다.
          6. 반동 없이 천천히 반복한다.`,
              videoUrl: "https://www.youtube.com/embed/TERPS-UjjNA",
  };
  return (
    <div className="row" style={{ background:"#f5f7fb", padding:10, cursor:"pointer" }}
         onClick={() => onSelect && onSelect(data)}>
      <strong>{data.name}</strong>
      <div style={{ fontSize:14, opacity:.8 }}>{data.sets}</div>
    </div>
  );
}
