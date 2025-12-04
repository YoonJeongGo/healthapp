import React from "react";

/** 인클라인 벤치프레스 (chest) */
export default function InclineBenchPress({ onSelect }) {
  const data = {
    id: "InclineBenchPress",
    name: "인클라인 벤치프레스",
    part: "chest",

    desc: `자극부위: 상부 대흉근, 전면 삼각근
          호흡법: 내릴 때 들이마시고, 올릴 때 내쉰다.

          운동방법
          1. 벤치를 30~45도 각도로 세운다.
          2. 바벨을 잡고 쇄골 방향으로 천천히 내린다.
          3. 팔꿈치가 어깨 아래로 떨어지지 않도록 조정한다.
          4. 가슴 상부의 수축을 느끼며 밀어올린다.
          5. 팔을 완전히 펴지 않고 1초간 수축 유지한다.
          6. 상부 자극을 유지하며 8~12회 반복한다.`,
              videoUrl: "https://www.youtube.com/embed/hEnKBihV7uY",
  };
  return (
    <div className="row" style={{ background:"#f5f7fb", padding:10, cursor:"pointer" }}
         onClick={() => onSelect && onSelect(data)}>
      <strong>{data.name}</strong>
      <div style={{ fontSize:14, opacity:.8 }}>{data.sets}</div>
    </div>
  );
}
