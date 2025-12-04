import React from "react";

/** 플랭크 투 푸쉬업 (full) */
export default function PlankToPushUp({ onSelect }) {
  const data = {
    id: "PlankToPushUp",
    name: "플랭크 투 푸쉬업",
    part: "full",

    desc: `자극부위: 어깨, 복근, 삼두, 코어 전체
          호흡법: 팔을 펴며 올라올 때 내쉰다.

          운동방법
          1. 팔꿈치 플랭크 자세로 시작한다.
          2. 한쪽 팔씩 바닥을 짚어 푸쉬업 자세로 올라온다.
          3. 다시 팔꿈치로 내려가 원위치로 돌아간다.
          4. 코어를 조이며 몸이 좌우로 흔들리지 않게 한다.
          5. 리듬 있게 30~60초간 반복한다.`,
              videoUrl: "https://www.youtube.com/embed/bqQO1dW14wk",
  };
  return (
    <div className="row" style={{ background:"#f5f7fb", padding:10, cursor:"pointer" }}
         onClick={() => onSelect && onSelect(data)}>
      <strong>{data.name}</strong>
      <div style={{ fontSize:14, opacity:.8 }}>{data.sets}</div>
    </div>
  );
}
