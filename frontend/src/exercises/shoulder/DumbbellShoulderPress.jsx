import React from "react";

/** 덤벨 숄더 프레스 (shoulder) */
export default function DumbbellShoulderPress({ onSelect }) {
  const data = {
    id: "DumbbellShoulderPress",
    name: "덤벨 숄더 프레스",
    part: "shoulder",

    desc: `자극부위: 전면 삼각근, 측면 삼각근
                     호흡법: 내릴 때 들이마시고, 올릴 때 내쉰다.

                     운동방법
                     1.	덤벨을 양손에 들고 어깨 옆에 둔다.
                     2.	팔꿈치를 약 90도로 유지한 상태에서 시작한다.
                     3.	덤벨을 머리 위로 천천히 밀어올린다.
                     4.	어깨의 중심으로 모으며 정점에서 1초 정지.
                     5.	천천히 원위치로 내려 반복한다.
                     6.	반동 없이 일정한 속도로 수행한다.`,
    videoUrl: "https://www.youtube.com/embed/B-aVuyhvLHU",
  };
  return (
    <div className="row" style={{ background:"#f5f7fb", padding:10, cursor:"pointer" }}
         onClick={() => onSelect && onSelect(data)}>
      <strong>{data.name}</strong>
      <div style={{ fontSize:14, opacity:.8 }}>{data.sets}</div>
    </div>
  );
}
