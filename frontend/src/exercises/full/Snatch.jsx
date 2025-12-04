import React from "react";

/** 스내치 (full) */
export default function Snatch({ onSelect }) {
  const data = {
    id: "Snatch",
    name: "스내치",
    part: "full",

    desc: `자극부위: 둔근, 햄스트링, 어깨, 등, 코어
          호흡법: 들어올릴 때 내쉰다.

          운동방법
          1. 바벨을 넓게 잡고 정강이 앞에 둔다.
          2. 데드리프트처럼 바벨을 들어올리며 몸 가까이 당긴다.
          3. 폭발적으로 팔을 펴며 머리 위로 바벨을 밀어올린다.
          4. 상체를 곧게 세우며 밸런스를 유지한다.
          5. 천천히 머리 뒤로 내리고 반복한다.`,
              videoUrl: "https://www.youtube.com/embed/QkIQHNxQ0-Y",
  };
  return (
    <div className="row" style={{ background:"#f5f7fb", padding:10, cursor:"pointer" }}
         onClick={() => onSelect && onSelect(data)}>
      <strong>{data.name}</strong>
      <div style={{ fontSize:14, opacity:.8 }}>{data.sets}</div>
    </div>
  );
}
