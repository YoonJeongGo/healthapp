import React from "react";

/** 덤벨 플라이 (chest) */
export default function DumbbellFly({ onSelect }) {
  const data = {
    id: "DumbbellFly",
    name: "덤벨 플라이",
    part: "chest",

    desc: `자극부위: 대흉근 안쪽
           호흡법: 팔을 벌릴 때 들이마시고, 모을 때 내쉰다.

           운동방법
           1. 벤치에 누워 양손에 덤벨을 들고 팔을 가슴 위로 올린다.
           2. 팔꿈치를 살짝 굽히고 천천히 양옆으로 벌린다.
           3. 대흉근이 늘어나는 느낌이 들 때까지 내린다.
           4. 가슴 근육을 조이듯 팔을 모은다.
           5. 반동 없이 부드럽게 반복한다.
           6. 팔의 각도를 일정하게 유지한다.`,
               videoUrl: "https://www.youtube.com/embed/9Hw3g4_Mydw",
  };
  return (
    <div className="row" style={{ background:"#f5f7fb", padding:10, cursor:"pointer" }}
         onClick={() => onSelect && onSelect(data)}>
      <strong>{data.name}</strong>
      <div style={{ fontSize:14, opacity:.8 }}>{data.sets}</div>
    </div>
  );
}
