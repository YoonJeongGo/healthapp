import React from "react";

/** 해머 컬 (arm) */
export default function HammerCurl({ onSelect }) {
  const data = {
    id: "HammerCurl",
    name: "해머 컬",
    part: "arm",

    desc: `자극부위: 상완근, 상완요골근
          호흡법: 덤벨을 들어올릴 때 내쉰다.

          운동방법
          1. 덤벨을 손바닥이 서로 마주보는 그립으로 잡는다.
          2. 팔꿈치를 고정한 채 팔을 굽혀 덤벨을 들어올린다.
          3. 어깨 쪽으로 당길 때 팔꿈치가 움직이지 않게 한다.
          4. 정점에서 1초간 수축을 유지한다.
          5. 천천히 내리며 반복한다.`,
              videoUrl: "https://www.youtube.com/embed/zC3nLlEvin4",
  };
  return (
    <div className="row" style={{ background:"#f5f7fb", padding:10, cursor:"pointer" }}
         onClick={() => onSelect && onSelect(data)}>
      <strong>{data.name}</strong>
      <div style={{ fontSize:14, opacity:.8 }}>{data.sets}</div>
    </div>
  );
}
