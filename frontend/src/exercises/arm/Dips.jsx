import React from "react";

/** 딥스 (arm) */
export default function Dips({ onSelect }) {
  const data = {
    id: "Dips",
    name: "딥스",
    part: "arm",

    desc: `자극부위: 상완삼두근, 전면 삼각근
           호흡법: 내려갈 때 들이마시고, 올라올 때 내쉰다.

           운동방법
           1. 벤치에 손을 대고 다리를 앞으로 뻗는다.
           2. 팔꿈치를 굽혀 상체를 천천히 내린다.
           3. 팔이 90도 정도 될 때 멈춘다.
           4. 팔을 펴며 몸을 밀어올린다.
           5. 반동 없이 천천히 반복한다.`,
               videoUrl: "https://www.youtube.com/embed/2z8JmcrW-As",
  };
  return (
    <div className="row" style={{ background:"#f5f7fb", padding:10, cursor:"pointer" }}
         onClick={() => onSelect && onSelect(data)}>
      <strong>{data.name}</strong>
      <div style={{ fontSize:14, opacity:.8 }}>{data.sets}</div>
    </div>
  );
}
