import React from "react";

/** 레그 프레스 (lower) */
export default function LegPress({ onSelect }) {
  const data = {
    id: "LegPress",
    name: "레그 프레스",
    part: "lower",

    desc: `자극부위: 대퇴사두근, 둔근
          호흡법: 무게를 밀 때 내쉰다.

          운동방법
          1. 기계에 앉아 발을 어깨너비로 플레이트에 올린다.
          2. 무릎이 90도 정도 되도록 조정한다.
          3. 허리가 뜨지 않게 등판을 고정하고 무게를 내린다.
          4. 발뒤꿈치로 밀며 다리를 펴준다.
          5. 무릎을 완전히 펴지 말고 긴장 유지.
          6. 천천히 원위치로 돌아온다.`,
              videoUrl: "https://www.youtube.com/embed/A-JppJDQS44",
  };
  return (
    <div className="row" style={{ background:"#f5f7fb", padding:10, cursor:"pointer" }}
         onClick={() => onSelect && onSelect(data)}>
      <strong>{data.name}</strong>
      <div style={{ fontSize:14, opacity:.8 }}>{data.sets}</div>
    </div>
  );
}
