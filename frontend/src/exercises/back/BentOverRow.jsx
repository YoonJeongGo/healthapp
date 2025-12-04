import React from "react";

/** 벤트오버 로우 (back) */
export default function BentOverRow({ onSelect }) {
  const data = {
    id: "BentOverRow",
    name: "벤트오버 로우",
    part: "back",

    desc: `자극부위: 광배근, 능형근, 척추기립근, 후면 삼각근
          호흡법: 바벨을 당길 때 내쉰다.

          운동방법
          1. 어깨너비로 발을 벌리고 바벨을 오버그립으로 잡는다.
          2. 무릎을 살짝 굽히고 상체를 45도 정도 숙인다.
          3. 허리를 곧게 펴고 복부에 긴장을 유지한다.
          4. 바벨을 배꼽 쪽으로 당기며 광배근을 조인다.
          5. 팔로 당기지 말고 등으로 당긴다는 느낌으로 수행한다.
          6. 천천히 바벨을 내리며 등 근육의 늘어남을 느낀다.`,
              videoUrl: "https://www.youtube.com/embed/wuM_ayYZeSg",
  };
  return (
    <div className="row" style={{ background:"#f5f7fb", padding:10, cursor:"pointer" }}
         onClick={() => onSelect && onSelect(data)}>
      <strong>{data.name}</strong>
      <div style={{ fontSize:14, opacity:.8 }}>{data.sets}</div>
    </div>
  );
}
