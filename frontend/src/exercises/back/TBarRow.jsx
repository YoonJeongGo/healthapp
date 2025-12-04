import React from "react";

/** 티바 로우 (back) */
export default function TBarRow({ onSelect }) {
  const data = {
    id: "TBarRow",
    name: "티바 로우",
    part: "back",

    desc: `자극부위: 광배근, 척추기립근, 후면 삼각근
          호흡법: 당길 때 내쉰다.

          운동방법
          1. 바벨 한쪽 끝을 고정하고 손잡이를 부착한다.
          2. 무릎을 살짝 굽히고 상체를 45도 정도 숙인다.
          3. 바벨을 허리 쪽으로 당기며 가슴을 내민다.
          4. 팔꿈치를 몸에 붙이며 등 근육을 수축한다.
          5. 천천히 바벨을 내리고 반복한다.
          6. 반동 없이 등으로만 당긴다.`,
              videoUrl: "https://www.youtube.com/embed/pPOLnuzkMPQ",
  };
  return (
    <div className="row" style={{ background:"#f5f7fb", padding:10, cursor:"pointer" }}
         onClick={() => onSelect && onSelect(data)}>
      <strong>{data.name}</strong>
      <div style={{ fontSize:14, opacity:.8 }}>{data.sets}</div>
    </div>
  );
}
