import React from "react";

/** 클린 앤 프레스 (full) */
export default function CleanAndPress({ onSelect }) {
  const data = {
    id: "CleanAndPress",
    name: "클린 앤 프레스",
    part: "full",

    desc: `자극부위: 전신 (대퇴사두근, 둔근, 등, 어깨, 팔)
          호흡법: 들어올릴 때 내쉰다.

          운동방법
          1. 발을 어깨너비로 벌리고 바벨을 정강이 앞에 둔다.
          2. 데드리프트처럼 바벨을 들어올려 어깨 높이로 당긴다.
          3. 손목을 돌려 바벨을 어깨 위로 올린다.
          4. 곧바로 머리 위로 밀어올리며 전신을 사용한다.
          5. 천천히 어깨로 내리고 다시 바닥으로 내려놓는다.`,
              videoUrl: "https://www.youtube.com/embed/a9me5ZTgKWk",
  };
  return (
    <div className="row" style={{ background:"#f5f7fb", padding:10, cursor:"pointer" }}
         onClick={() => onSelect && onSelect(data)}>
      <strong>{data.name}</strong>
      <div style={{ fontSize:14, opacity:.8 }}>{data.sets}</div>
    </div>
  );
}
