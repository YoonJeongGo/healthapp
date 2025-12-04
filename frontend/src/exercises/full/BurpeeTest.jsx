import React from "react";

/** 버피 테스트 (full) */
export default function BurpeeTest({ onSelect }) {
  const data = {
    id: "BurpeeTest",
    name: "버피 테스트",
    part: "full",

    desc: `자극부위: 전신, 특히 하체·가슴·코어
          호흡법: 점프 후 착지 시 들이마시고, 올라올 때 내쉰다.

          운동방법
          1. 서 있다가 손을 바닥에 대며 스쿼트 자세로 내려간다.
          2. 다리를 뒤로 뻗어 푸쉬업 자세로 만든다.
          3. 팔을 굽혀 푸쉬업 1회를 수행한다.
          4. 다리를 다시 앞으로 당기며 일어서 점프한다.
          5. 부드럽게 착지하며 반복한다.`,
              videoUrl: "https://www.youtube.com/embed/x4a1LyYNV4M",
  };
  return (
    <div className="row" style={{ background:"#f5f7fb", padding:10, cursor:"pointer" }}
         onClick={() => onSelect && onSelect(data)}>
      <strong>{data.name}</strong>
      <div style={{ fontSize:14, opacity:.8 }}>{data.sets}</div>
    </div>
  );
}
