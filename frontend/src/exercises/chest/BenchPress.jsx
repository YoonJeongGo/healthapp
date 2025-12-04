import React from "react";

/** 벤치프레스 (chest) */
export default function BenchPress({ onSelect }) {
  const data = {
    id: "BenchPress",
    name: "벤치프레스",
    part: "chest",

    desc: `자극부위: 대흉근 전체, 전면 삼각근, 삼두근
           호흡법: 바벨을 내릴 때 들이마시고, 밀어올릴 때 내쉰다.

           운동방법
           1. 플랫 벤치에 누워 바벨을 어깨보다 약간 넓게 잡는다.
           2. 가슴을 활짝 펴고 견갑골을 뒤로 모은다.
           3. 팔꿈치를 옆으로 벌리지 않게 하며 천천히 바벨을 내린다.
           4. 바벨이 가슴 중앙 부근에 닿을 정도로 내린다.
           5. 가슴의 힘으로 바벨을 수직으로 밀어올린다.
           6. 팔을 완전히 펴지 않고 긴장을 유지한다.
           7. 일정한 속도로 8~12회를 반복한다.`,
           videoUrl: "https://www.youtube.com/embed/A2kHURY746E",
  };
  return (
    <div className="row" style={{ background:"#f5f7fb", padding:10, cursor:"pointer" }}
         onClick={() => onSelect && onSelect(data)}>
      <strong>{data.name}</strong>
      <div style={{ fontSize:14, opacity:.8 }}>{data.sets}</div>
    </div>
  );
}
