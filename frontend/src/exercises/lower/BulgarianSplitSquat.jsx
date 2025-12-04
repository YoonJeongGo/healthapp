import React from "react";

/** 불가리안 스플릿 스쿼트 (lower) */
export default function BulgarianSplitSquat({ onSelect }) {
  const data = {
    id: "BulgarianSplitSquat",
    name: "불가리안 스플릿 스쿼트",
    part: "lower",

    desc: `자극부위: 둔근, 대퇴사두근
          호흡법: 내려갈 때 들이마시고, 올라올 때 내쉰다.

          운동방법
          1. 한쪽 발을 뒤의 벤치 위에 올린다.
          2. 앞발은 약 1m 앞에 두고 상체를 곧게 유지한다.
          3. 무릎을 굽혀 엉덩이를 낮춘다.
          4. 앞쪽 허벅지가 지면과 평행할 때까지 내려간다.
          5. 앞발의 뒤꿈치로 밀어 일어선다.
          6. 좌우 다리를 교대하며 반복한다.`,
              videoUrl: "https://www.youtube.com/embed/YOibl8B4ljk",
  };
  return (
    <div className="row" style={{ background:"#f5f7fb", padding:10, cursor:"pointer" }}
         onClick={() => onSelect && onSelect(data)}>
      <strong>{data.name}</strong>
      <div style={{ fontSize:14, opacity:.8 }}>{data.sets}</div>
    </div>
  );
}
