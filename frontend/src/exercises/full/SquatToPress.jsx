import React from "react";

/** 스쿼트 투 프레스 (full) */
export default function SquatToPress({ onSelect }) {
  const data = {
    id: "SquatToPress",
    name: "스쿼트 투 프레스",
    part: "full",

    desc: `자극부위: 하체, 어깨, 코어
          호흡법: 일어날 때 내쉰다.

          운동방법
          1. 양손에 덤벨을 들고 어깨 위에 둔다.
          2. 스쿼트 자세로 내려가 허벅지가 평행이 되게 만든다.
          3. 일어서면서 동시에 덤벨을 머리 위로 밀어올린다.
          4. 팔을 내리며 스쿼트로 다시 내려간다.
          5. 자연스럽게 연결된 동작으로 반복한다.`,
              videoUrl: "https://www.youtube.com/embed/H7KVzKP_Fxo",
  };
  return (
    <div className="row" style={{ background:"#f5f7fb", padding:10, cursor:"pointer" }}
         onClick={() => onSelect && onSelect(data)}>
      <strong>{data.name}</strong>
      <div style={{ fontSize:14, opacity:.8 }}>{data.sets}</div>
    </div>
  );
}
