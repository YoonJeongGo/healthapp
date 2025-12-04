import React from "react";

/** 덤벨 얼터네이트 컬 (arm) */
export default function DumbbellAlternateCurl({ onSelect }) {
  const data = {
    id: "DumbbellAlternateCurl",
    name: "덤벨 얼터네이트 컬",
    part: "arm",

    desc: `자극부위: 상완이두근, 상완근
          호흡법: 덤벨을 올릴 때 내쉰다.

          운동방법
          1. 양손에 덤벨을 들고 손바닥이 허벅지를 향하게 한다.
          2. 한쪽 팔을 돌려 손바닥이 위로 향하도록 회전하며 들어올린다.
          3. 정점에서 이두근을 강하게 수축시킨다.
          4. 천천히 내리고 반대쪽으로 반복한다.
          5. 몸통이 흔들리지 않게 코어에 긴장을 유지한다.`,
              videoUrl: "https://www.youtube.com/embed/ykJmrZ5v0Oo",
  };
  return (
    <div className="row" style={{ background:"#f5f7fb", padding:10, cursor:"pointer" }}
         onClick={() => onSelect && onSelect(data)}>
      <strong>{data.name}</strong>
      <div style={{ fontSize:14, opacity:.8 }}>{data.sets}</div>
    </div>
  );
}
