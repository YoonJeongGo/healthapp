import React from "react";

/** 프론트 레이즈 (shoulder) */
export default function FrontRaise({ onSelect }) {
  const data = {
    id: "FrontRaise",
    name: "프론트 레이즈",
    part: "shoulder",

    desc:  `자극부위: 전면 삼각근
          호흡법: 팔을 올릴 때 내쉰다.

          운동방법
          1. 양손에 덤벨을 들고 허벅지 앞에 둔다.
          2. 팔꿈치를 살짝 굽힌 채 앞으로 들어올린다.
          3. 어깨 높이까지 올린 후 1초간 정지한다.
          4. 천천히 내리며 자극을 유지한다.
          5. 몸통이 흔들리지 않게 코어에 힘을 준다.`,
              videoUrl: "https://www.youtube.com/embed/-t7fuZ0KhDA",
  };
  return (
    <div className="row" style={{ background:"#f5f7fb", padding:10, cursor:"pointer" }}
         onClick={() => onSelect && onSelect(data)}>
      <strong>{data.name}</strong>
      <div style={{ fontSize:14, opacity:.8 }}>{data.sets}</div>
    </div>
  );
}
