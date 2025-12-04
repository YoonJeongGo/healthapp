import React from "react";

/** 풀업 (back) */
export default function PullUp({ onSelect }) {
  const data = {
    id: "PullUp",
    name: "풀업",
    part: "back",

    desc: `자극부위: 광배근, 이두근, 중부 승모근
          호흡법: 올라올 때 내쉰다.

          운동방법
          1. 철봉을 어깨보다 넓게 잡는다.
          2. 팔을 완전히 펴고 몸을 일직선으로 만든다.
          3. 광배근의 힘으로 가슴을 철봉 쪽으로 끌어올린다.
          4. 턱이 철봉 위로 올라오면 1초간 정지한다.
          5. 천천히 내려오며 등 근육의 늘어남을 느낀다.
          6. 반동 없이 수행한다.`,
              videoUrl: "https://www.youtube.com/embed/IpMIJKE4U7U",
  };
  return (
    <div className="row" style={{ background:"#f5f7fb", padding:10, cursor:"pointer" }}
         onClick={() => onSelect && onSelect(data)}>
      <strong>{data.name}</strong>
      <div style={{ fontSize:14, opacity:.8 }}>{data.sets}</div>
    </div>
  );
}
