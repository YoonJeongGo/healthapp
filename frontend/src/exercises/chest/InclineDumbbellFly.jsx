import React from "react";

/** 인클라인 덤벨 플라이 (chest) */
export default function InclineDumbbellFly({ onSelect }) {
  const data = {
    id: "InclineDumbbellFly",
    name: "인클라인 덤벨 플라이",
    part: "chest",

    desc: `자극부위: 상부 대흉근
          호흡법: 벌릴 때 들이마시고, 모을 때 내쉰다.

          운동방법
          1. 인클라인 벤치(30~45도)에 누워 덤벨을 든다.
          2. 팔꿈치를 약간 굽히고 양팔을 천천히 벌린다.
          3. 상부 가슴의 늘어남을 느끼며 멈춘다.
          4. 가슴 상부를 수축시키며 덤벨을 모은다.
          5. 천천히 반복한다.`,
              videoUrl: "https://www.youtube.com/embed/2kF_Yntd_UE",
  };
  return (
    <div className="row" style={{ background:"#f5f7fb", padding:10, cursor:"pointer" }}
         onClick={() => onSelect && onSelect(data)}>
      <strong>{data.name}</strong>
      <div style={{ fontSize:14, opacity:.8 }}>{data.sets}</div>
    </div>
  );
}
