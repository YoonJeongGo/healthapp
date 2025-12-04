import React from "react";

/** 클로즈 그립 벤치프레스 (arm) */
export default function CloseGripBenchPress({ onSelect }) {
  const data = {
    id: "CloseGripBenchPress",
    name: "클로즈 그립 벤치프레스",
    part: "arm",

    desc: `자극부위: 상완삼두근, 대흉근 안쪽
          호흡법: 바벨을 내릴 때 들이마시고, 밀어올릴 때 내쉰다.

          운동방법
          1. 벤치에 누워 어깨너비보다 좁게 바벨을 잡는다.
          2. 팔꿈치를 몸에 가깝게 유지하며 바벨을 천천히 내린다.
          3. 가슴 중간에 닿을 때까지 내린 후 팔로 밀어올린다.
          4. 삼두근의 수축을 느끼며 1초 유지한다.
          5. 반동 없이 반복한다.`,
              videoUrl: "https://www.youtube.com/embed/wxVReVxAuk0",
  };
  return (
    <div className="row" style={{ background:"#f5f7fb", padding:10, cursor:"pointer" }}
         onClick={() => onSelect && onSelect(data)}>
      <strong>{data.name}</strong>
      <div style={{ fontSize:14, opacity:.8 }}>{data.sets}</div>
    </div>
  );
}
