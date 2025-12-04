import React from "react";

/** 프리처 컬 (arm) */
export default function PreacherCurl({ onSelect }) {
  const data = {
    id: "PreacherCurl",
    name: "프리처 컬",
    part: "arm",

    desc: `자극부위: 상완이두근
          호흡법: 덤벨 또는 바벨을 들어올릴 때 내쉰다.

          운동방법
          1. 프리처 벤치에 팔을 올리고 바벨을 언더그립으로 잡는다.
          2. 팔을 완전히 펴기 직전까지 내린다.
          3. 이두의 장두(긴쪽)를 이용해 바벨을 들어올린다.
          4. 어깨나 몸통이 움직이지 않게 한다.
          5. 천천히 내리며 자극을 유지한다.`,
              videoUrl: "https://www.youtube.com/embed/fIWP-FRFNU0",
  };
  return (
    <div className="row" style={{ background:"#f5f7fb", padding:10, cursor:"pointer" }}
         onClick={() => onSelect && onSelect(data)}>
      <strong>{data.name}</strong>
      <div style={{ fontSize:14, opacity:.8 }}>{data.sets}</div>
    </div>
  );
}
