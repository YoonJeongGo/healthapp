import React from "react";

/** 런지 (lower) */
export default function Lunge({ onSelect }) {
  const data = {
    id: "Lunge",
    name: "런지",
    part: "lower",

    desc: `자극부위: 둔근, 대퇴사두근, 햄스트링
          호흡법: 내려갈 때 들이마시고, 올라올 때 내쉰다.

          운동방법
          1. 상체를 곧게 세운 상태로 한 발을 앞으로 내딛는다.
          2. 앞무릎이 발끝을 넘지 않게 주의하며 내려간다.
          3. 뒷무릎이 바닥에 거의 닿을 정도로 내린다.
          4. 앞발의 뒤꿈치로 밀어 일어선다.
          5. 좌우 번갈아가며 반복한다.
          6. 상체가 흔들리지 않게 균형을 유지한다.`,
              videoUrl: "https://www.youtube.com/embed/rrvxPmTLe0I",
  };
  return (
    <div className="row" style={{ background:"#f5f7fb", padding:10, cursor:"pointer" }}
         onClick={() => onSelect && onSelect(data)}>
      <strong>{data.name}</strong>
      <div style={{ fontSize:14, opacity:.8 }}>{data.sets}</div>
    </div>
  );
}
