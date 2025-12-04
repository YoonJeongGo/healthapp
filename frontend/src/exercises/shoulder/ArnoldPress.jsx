import React from "react";

/** 아놀드 프레스 (shoulder) */
export default function ArnoldPress({ onSelect }) {
  const data = {
    id: "ArnoldPress",
    name: "아놀드 프레스",
    part: "shoulder",

    desc:  `자극부위: 전면·측면 삼각근
          호흡법: 회전하며 올릴 때 내쉰다.

          운동방법
          1. 덤벨을 들고 손바닥이 얼굴을 향하게 한다.
          2. 덤벨을 머리 위로 밀면서 손바닥이 바깥을 향하게 회전시킨다.
          3. 정점에서 어깨를 수축하고 1초 유지한다.
          4. 천천히 회전하며 시작 자세로 돌아온다.
          5. 일정한 속도로 반복한다.`,
  };
  return (
    <div className="row" style={{ background:"#f5f7fb", padding:10, cursor:"pointer" }}
         onClick={() => onSelect && onSelect(data)}>
      <strong>{data.name}</strong>
      <div style={{ fontSize:14, opacity:.8 }}>{data.sets}</div>
    </div>
  );
}
