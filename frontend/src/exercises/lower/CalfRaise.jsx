import React from "react";

/** 카프 레이즈 (lower) */
export default function CalfRaise({ onSelect }) {
  const data = {
    id: "CalfRaise",
    name: "카프 레이즈",
    part: "lower",

    desc: `자극부위: 비복근, 가자미근 (종아리)
          호흡법: 올릴 때 내쉰다.

          운동방법
          1. 발끝을 계단이나 블록에 올려놓는다.
          2. 균형을 잡고 발뒤꿈치를 천천히 들어올린다.
          3. 종아리에 자극이 느껴질 때까지 올린다.
          4. 1초간 정지 후 천천히 내려온다.
          5. 무릎은 살짝 굽혀 긴장을 유지한다.`,
              videoUrl: "https://www.youtube.com/embed/_2jS6i9I_QI",
  };
  return (
    <div className="row" style={{ background:"#f5f7fb", padding:10, cursor:"pointer" }}
         onClick={() => onSelect && onSelect(data)}>
      <strong>{data.name}</strong>
      <div style={{ fontSize:14, opacity:.8 }}>{data.sets}</div>
    </div>
  );
}
