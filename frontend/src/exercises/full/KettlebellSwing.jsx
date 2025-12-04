import React from "react";

/** 케틀벨 스윙 (full) */
export default function KettlebellSwing({ onSelect }) {
  const data = {
    id: "KettlebellSwing",
    name: "케틀벨 스윙",
    part: "full",

    desc: `자극부위: 둔근, 햄스트링, 코어, 어깨
          호흡법: 스윙이 올라올 때 내쉰다.

          운동방법
          1. 케틀벨을 두 다리 사이에 두고 선다.
          2. 무릎을 약간 굽히고 엉덩이를 뒤로 뺀다.
          3. 양손으로 케틀벨을 잡고 다리 사이로 보낸다.
          4. 엉덩이의 폭발적인 힘으로 케틀벨을 어깨 높이까지 스윙한다.
          5. 팔로 당기지 말고 하체 힘으로만 올린다.
          6. 리듬감 있게 반복한다.`,
              videoUrl: "https://www.youtube.com/embed/wVqjblmUO6Q",
  };
  return (
    <div className="row" style={{ background:"#f5f7fb", padding:10, cursor:"pointer" }}
         onClick={() => onSelect && onSelect(data)}>
      <strong>{data.name}</strong>
      <div style={{ fontSize:14, opacity:.8 }}>{data.sets}</div>
    </div>
  );
}
