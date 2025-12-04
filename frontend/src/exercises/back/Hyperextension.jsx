import React from "react";

/** 하이퍼익스텐션 (back) */
export default function Hyperextension({ onSelect }) {
  const data = {
    id: "Hyperextension",
    name: "하이퍼익스텐션",
    part: "back",

    desc: `자극부위: 척추기립근, 둔근, 햄스트링
          호흡법: 상체를 올릴 때 내쉰다.

          운동방법
          1. 백 익스텐션 기구에 허벅지를 고정한다.
          2. 팔을 가슴 앞에서 교차하고 상체를 숙인다.
          3. 허리를 곧게 펴며 천천히 상체를 들어올린다.
          4. 척추기립근의 수축을 느끼며 1초간 정지한다.
          5. 과하게 젖히지 않고 천천히 내려간다.
          6. 둔근과 허리의 조합으로 움직임을 조절한다.`,
              videoUrl: "https://www.youtube.com/embed/vy9V2snzwMc",
  };
  return (
    <div className="row" style={{ background:"#f5f7fb", padding:10, cursor:"pointer" }}
         onClick={() => onSelect && onSelect(data)}>
      <strong>{data.name}</strong>
      <div style={{ fontSize:14, opacity:.8 }}>{data.sets}</div>
    </div>
  );
}
