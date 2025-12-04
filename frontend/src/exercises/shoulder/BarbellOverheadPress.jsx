import React from "react";

/** 바벨 오버헤드 프레스 (shoulder) */
export default function BarbellOverheadPress({ onSelect }) {
  const data = {
    id: "BarbellOverheadPress",
    name: "바벨 오버헤드 프레스",
    part: "shoulder",

    desc:  `자극부위: 전면 삼각근, 상부 승모근
          호흡법: 내릴 때 들이마시고, 올릴 때 내쉰다.

          운동방법
          1. 바벨을 어깨 앞에 위치시킨다.
          2. 코어를 조이고 허리를 과신전하지 않는다.
          3. 머리 위로 수직으로 바벨을 들어올린다.
          4. 팔을 완전히 펴지 않고 긴장 유지.
          5. 천천히 어깨까지 내린다.
          6. 반동 없이 일정한 리듬으로 반복한다.`,
              videoUrl: "https://www.youtube.com/embed/2yjwXTZQDDI",
  };
  return (
    <div className="row" style={{ background:"#f5f7fb", padding:10, cursor:"pointer" }}
         onClick={() => onSelect && onSelect(data)}>
      <strong>{data.name}</strong>
      <div style={{ fontSize:14, opacity:.8 }}>{data.sets}</div>
    </div>
  );
}
