import React from "react";

/** 디클라인 벤치프레스 (chest) */
export default function DeclineBenchPress({ onSelect }) {
  const data = {
    id: "DeclineBenchPress",
    name: "디클라인 벤치프레스",
    part: "chest",

    desc: `자극부위: 하부 대흉근
          호흡법: 바벨을 내릴 때 들이마시고, 밀어올릴 때 내쉰다.

          운동방법
          1. 벤치를 15~30도 아래로 기울인다.
          2. 바벨을 가슴 하단 방향으로 내린다.
          3. 팔꿈치가 어깨보다 아래쪽으로 향하도록 조정한다.
          4. 가슴 하부를 수축시키며 밀어올린다.
          5. 반동 없이 천천히 8~10회 반복한다.`,
              videoUrl: "https://www.youtube.com/embed/jYgpC5pFb20",
  };
  return (
    <div className="row" style={{ background:"#f5f7fb", padding:10, cursor:"pointer" }}
         onClick={() => onSelect && onSelect(data)}>
      <strong>{data.name}</strong>
      <div style={{ fontSize:14, opacity:.8 }}>{data.sets}</div>
    </div>
  );
}
