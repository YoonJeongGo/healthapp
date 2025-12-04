import React from "react";

/** 오버헤드 트라이셉스 익스텐션 (arm) */
export default function OverheadTricepsExtension({ onSelect }) {
  const data = {
    id: "OverheadTricepsExtension",
    name: "오버헤드 트라이셉스 익스텐션",
    part: "arm",

    desc: `자극부위: 상완삼두근 (특히 장두)
          호흡법: 팔을 펴며 올릴 때 내쉰다.

          운동방법
          1. 덤벨을 양손으로 잡고 머리 뒤로 내린다.
          2. 팔꿈치를 귀 옆에 고정한 채 팔을 위로 펴준다.
          3. 삼두근의 수축을 느끼며 1초간 유지한다.
          4. 천천히 내리며 반복한다.
          5. 허리를 과신전하지 않도록 코어를 조인다.`,
              videoUrl: "https://www.youtube.com/embed/nRiJVZDpdL0",
  };
  return (
    <div className="row" style={{ background:"#f5f7fb", padding:10, cursor:"pointer" }}
         onClick={() => onSelect && onSelect(data)}>
      <strong>{data.name}</strong>
      <div style={{ fontSize:14, opacity:.8 }}>{data.sets}</div>
    </div>
  );
}
