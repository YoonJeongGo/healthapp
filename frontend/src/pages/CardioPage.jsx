// frontend/src/pages/CardioPage.jsx
import React, { useState } from "react";
import "./CommonPage.css"; // 공통 스타일 쓰고 있으면 유지, 아니면 빼도 됨

function CardioPage() {
  const cardioTypes = [
    { id: "treadmill", name: "런닝머신", desc: "속도와 경사를 조절하는 기본 유산소" },
    { id: "running",   name: "실외 러닝", desc: "실외에서 하는 조깅/런닝" },
    { id: "walking",   name: "걷기",      desc: "저강도, 초보자용 유산소" },
    { id: "bike",      name: "사이클",    desc: "무릎 부담이 적은 하체 중심 유산소" },
    { id: "row",       name: "로잉머신",  desc: "전신 사용, 상·하체 균형 유산소" },
    { id: "stairs",    name: "계단 오르기", desc: "강도가 높은 하체·심폐 운동" },
  ];

  const [selectedType, setSelectedType] = useState("treadmill");
  const [minutes, setMinutes]         = useState(20);
  const [intensity, setIntensity]     = useState("normal");
  const [weight, setWeight]           = useState(70);

  // 간단한 MET 값 (대략)
  const MET_MAP = {
    treadmill: 7,   // 중간 속도 러닝
    running:   8,
    walking:   3.5,
    bike:      6,
    row:       7,
    stairs:    8,
  };

  const intensityFactor =
    intensity === "easy"   ? 0.8 :
    intensity === "hard"   ? 1.2 :
                              1.0;

  const calcCalories = () => {
    const met = MET_MAP[selectedType] || 5;
    // kcal = MET * 3.5 * 체중(kg) / 200 * 시간(분)
    const kcal = (met * 3.5 * weight) / 200 * minutes * intensityFactor;
    return Math.round(kcal);
  };

  const selectedObj = cardioTypes.find((c) => c.id === selectedType);

  return (
    <main className="page-wrap">
      <h2 className="page-title">유산소 (Cardio)</h2>
      <p className="hint">
        유산소 운동 종류, 시간, 강도를 선택하면 예상 소모 칼로리를 보여줍니다.
      </p>

      {/* 1. 유산소 종류 선택 */}
      <section className="cardio-section">
        <h3>1. 유산소 종류 선택</h3>
        <div className="cardio-type-list">
          {cardioTypes.map((c) => (
            <button
              key={c.id}
              className={`cardio-type-item ${
                selectedType === c.id ? "selected" : ""
              }`}
              onClick={() => setSelectedType(c.id)}
            >
              <div className="name">{c.name}</div>
              <div className="desc">{c.desc}</div>
            </button>
          ))}
        </div>
      </section>

      {/* 2. 시간 / 강도 / 체중 입력 */}
      <section className="cardio-section">
        <h3>2. 시간 / 강도 / 체중 입력</h3>
        <div className="cardio-form">
          <label>
            시간(분)
            <input
              type="number"
              value={minutes}
              min={5}
              max={180}
              onChange={(e) => setMinutes(Number(e.target.value) || 0)}
            />
          </label>

          <label>
            강도
            <select
              value={intensity}
              onChange={(e) => setIntensity(e.target.value)}
            >
              <option value="easy">초급 (Easy)</option>
              <option value="normal">중급 (Normal)</option>
              <option value="hard">고급 (Hard)</option>
            </select>
          </label>

          <label>
            체중(kg)
            <input
              type="number"
              value={weight}
              min={30}
              max={200}
              onChange={(e) => setWeight(Number(e.target.value) || 0)}
            />
          </label>
        </div>
      </section>

      {/* 3. 칼로리 결과 */}
      <section className="cardio-section">
        <h3>3. 예상 소모 칼로리</h3>
        <div className="cardio-result">
          <p>
            선택한 운동: <strong>{selectedObj?.name}</strong>
          </p>
          <p>
            예상 소모 칼로리:{" "}
            <strong>{isNaN(calcCalories()) ? 0 : calcCalories()} kcal</strong>
          </p>
          <p className="small">
            * 실제 소모 칼로리는 개인의 체력, 속도, 환경에 따라 달라질 수 있습니다.
          </p>
        </div>
      </section>
    </main>
  );
}

export default CardioPage;
