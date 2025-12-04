import React from "react";

/** 레그 컬 (lower) */
export default function LegCurl({ onSelect }) {
  const data = {
    id: "LegCurl",
    name: "레그 컬",
    part: "lower",

    desc: `자극부위: 햄스트링
          호흡법: 다리를 굽힐 때 내쉰다.

          운동방법
          1. 엎드린 자세로 기계에 몸을 고정한다.
          2. 패드를 발목 뒤쪽에 위치시킨다.
          3. 허리를 고정한 채 다리를 천천히 굽힌다.
          4. 햄스트링이 수축될 때 잠시 멈춘다.
          5. 천천히 원위치로 돌아온다.
          6. 반동 없이 일정한 속도로 반복한다.`,
              videoUrl: "https://www.youtube.com/embed/9w8d_EL-7e4",
  };
  return (
    <div className="row" style={{ background:"#f5f7fb", padding:10, cursor:"pointer" }}
         onClick={() => onSelect && onSelect(data)}>
      <strong>{data.name}</strong>
      <div style={{ fontSize:14, opacity:.8 }}>{data.sets}</div>
    </div>
  );
}
