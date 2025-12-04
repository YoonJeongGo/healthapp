import React from "react";

/** 바벨 컬 (arm) */
export default function BarbellCurl({ onSelect }) {
  const data = {
    id: "BarbellCurl",
    name: "바벨 컬",
    part: "arm",
    desc: `자극부위: 상완이두근 (biceps brachii)
          호흡법: 올릴 때 내쉰다, 내릴 때 들이마신다.

          운동방법
          1. 어깨너비로 바벨을 언더그립(손바닥 위쪽)으로 잡는다.
          2. 팔꿈치를 몸 옆에 고정한 채 팔을 굽혀 바벨을 들어올린다.
          3. 이두근이 수축될 때 1초간 유지한다.
          4. 천천히 내리며 이두의 긴장을 느낀다.
          5. 상체를 뒤로 젖히지 말고 반동 없이 수행한다.`,
              videoUrl: "https://www.youtube.com/embed/in7PaeYlhrM",
  };
  return (
    <div className="row" style={{ background:"#f5f7fb", padding:10, cursor:"pointer" }}
         onClick={() => onSelect && onSelect(data)}>
      <strong>{data.name}</strong>
      <div style={{ fontSize:14, opacity:.8 }}>{data.sets}</div>
    </div>
  );
}
