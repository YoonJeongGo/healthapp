import React from "react";

/** 랫풀다운 (back) */
export default function LatPulldown({ onSelect }) {
  const data = {
    id: "LatPulldown",
    name: "랫풀다운",
    part: "back",

    desc: `자극부위: 광배근, 하부 승모근, 이두근
          호흡법: 바를 내릴 때 내쉰다.

          운동방법
          1. 머신에 앉아 손잡이를 어깨보다 넓게 잡는다.
          2. 가슴을 내밀고 견갑골을 뒤로 모은다.
          3. 바를 턱 앞까지 천천히 내린다.
          4. 광배근을 조이며 팔이 아닌 등으로 당긴다.
          5. 천천히 원위치로 돌아오며 늘어남을 느낀다.
          6. 반동 없이 수행한다.`,
              videoUrl: "https://www.youtube.com/embed/HBzhk2pE7fI",
  };
  return (
    <div className="row" style={{ background:"#f5f7fb", padding:10, cursor:"pointer" }}
         onClick={() => onSelect && onSelect(data)}>
      <strong>{data.name}</strong>
      <div style={{ fontSize:14, opacity:.8 }}>{data.sets}</div>
    </div>
  );
}
