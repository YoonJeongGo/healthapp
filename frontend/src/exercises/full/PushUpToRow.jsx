import React from "react";

/** 푸쉬업 투 로우 (full) */
export default function PushUpToRow({ onSelect }) {
  const data = {
    id: "PushUpToRow",
    name: "푸쉬업 투 로우",
    part: "full",

    desc: `자극부위: 가슴, 삼두, 광배근, 코어
          호흡법: 푸쉬업 올라올 때 내쉰다.

          운동방법
          1. 덤벨을 잡고 푸쉬업 자세를 만든다.
          2. 팔꿈치를 굽혀 푸쉬업 1회를 수행한다.
          3. 올라오면서 한쪽 덤벨을 몸 옆으로 끌어올린다.
          4. 다시 내려가며 반대쪽으로 반복한다.
          5. 몸통이 흔들리지 않게 코어를 조인다.`,
              videoUrl: "https://www.youtube.com/embed/K97S1xPpPdo",

  };
  return (
    <div className="row" style={{ background:"#f5f7fb", padding:10, cursor:"pointer" }}
         onClick={() => onSelect && onSelect(data)}>
      <strong>{data.name}</strong>
      <div style={{ fontSize:14, opacity:.8 }}>{data.sets}</div>
    </div>
  );
}
