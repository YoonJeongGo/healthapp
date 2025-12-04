import React from "react";

/** 원암 덤벨 로우 (back) */
export default function OneArmDumbbellRow({ onSelect }) {
  const data = {
    id: "OneArmDumbbellRow",
    name: "원암 덤벨 로우",
    part: "back",

    desc: `자극부위: 광배근, 능형근, 척추기립근
          호흡법: 덤벨을 당길 때 내쉰다.

          운동방법
          1. 벤치에 한쪽 무릎과 손을 올리고 반대 손에 덤벨을 든다.
          2. 등을 곧게 펴고 가슴을 내민다.
          3. 덤벨을 허리 쪽으로 천천히 당긴다.
          4. 팔꿈치가 몸을 스치듯 지나가게 한다.
          5. 광배근의 수축을 느끼며 1초간 유지한다.
          6. 천천히 덤벨을 내리고 반복한다.`,
              videoUrl: "https://www.youtube.com/embed/Cs1OciJdZnc",
  };
  return (
    <div className="row" style={{ background:"#f5f7fb", padding:10, cursor:"pointer" }}
         onClick={() => onSelect && onSelect(data)}>
      <strong>{data.name}</strong>
      <div style={{ fontSize:14, opacity:.8 }}>{data.sets}</div>
    </div>
  );
}
