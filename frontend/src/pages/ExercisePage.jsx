// src/pages/ExercisePage.jsx
import React, { useMemo, useState } from "react";

// 전용 파트 컴포넌트들
import ChestExercises from "../exercises/chest/ChestExercises";
import LowerExercises from "../exercises/lower/LowerExercises";
import ShoulderExercises from "../exercises/shoulder/ShoulderExercises";
import BackExercises from "../exercises/back/BackExercises";
import ArmExercises from "../exercises/arm/ArmExercises";
import FullExercises from "../exercises/full/FullExercises";

import ExerciseDetail from "../components/ExerciseDetail";
import { ALL_EXERCISES } from "../data/allExercises";

/* ===== 파트 매칭(데이터 표기 보정) ===== */
const norm = (s = "") => String(s).replace(/\s+/g, "").toLowerCase();
function matchesPart(value, key) {
  const t = norm(value);
  switch (key) {
    case "chest":    return /(가슴|흉|chest|pec)/.test(t);
    case "lower":    return /(하체|대퇴|하퇴|leg|lower|quad|glute|ham)/.test(t);
    case "shoulder": return /(어깨|숄더|deltoid|shoulder)/.test(t);
    case "back":     return /(등|백|lat|back)/.test(t);
    case "arm":      return /(팔|암|bicep|tricep|arm)/.test(t);
    case "full":     return /(전신|풀바디|메트콘|full|total)/.test(t);
    default:         return true;
  }
}

/* ===== Fallback 목록: ALL_EXERCISES 기반 ===== */
function GenericList({ partKey, onSelect }) {
  const list = useMemo(() => {
    if (partKey === "all") return ALL_EXERCISES || [];
    return (ALL_EXERCISES || []).filter((e) => matchesPart(e.part, partKey));
  }, [partKey]);

  if (!list || list.length === 0) {
    return <div style={{ opacity: 0.7 }}>등록된 운동이 없습니다.</div>;
  }

  return (
    <div className="exercise-list">
      {list.map((ex) => (
        <div
          key={`${ex.name}-${ex.part || ""}`}
          className="card"
          style={{ cursor: "pointer" }}
          onClick={() =>
            onSelect({
              ...ex,
              // 🔧 표준화: ExerciseDetail이 기대하는 키로 맞춰서 전달
              name: ex.name || ex.title || "",
              part: ex.part || "",
              desc: ex.desc ?? ex.description ?? ex.descText ?? "",
              videoUrl: ex.videoUrl ?? ex.video ?? ex.embed ?? "",
            })
          }
        >
          <div className="card-title">{ex.name}</div>
          <div className="card-sub">{ex.part || ""}</div>
        </div>
      ))}
    </div>
  );
}

export default function ExercisePage() {
  const [selectedPart, setSelectedPart] = useState("all");
  const [selectedExercise, setSelectedExercise] = useState(null);

  // 동적 카운트 (데이터 기준)
  const counts = useMemo(() => {
    const base = { chest: 0, lower: 0, shoulder: 0, back: 0, arm: 0, full: 0, all: ALL_EXERCISES?.length || 0 };
    (ALL_EXERCISES || []).forEach((e) => {
      ["chest","lower","shoulder","back","arm","full"].forEach((k) => {
        if (matchesPart(e.part, k)) base[k] += 1;
      });
    });
    return base;
  }, []);

  const parts = [
    { key: "all",      label: `모두(${counts.all || 0})` },
    { key: "chest",    label: `가슴(${counts.chest || 0})` },
    { key: "lower",    label: `하체(${counts.lower || 0})` },
    { key: "shoulder", label: `어깨(${counts.shoulder || 0})` },
    { key: "back",     label: `등(${counts.back || 0})` },
    { key: "arm",      label: `팔(${counts.arm || 0})` },
    { key: "full",     label: `전신(${counts.full || 0})` },
  ];

  // 전용 컴포넌트 매핑 (없으면 Fallback 사용)
  const componentMap = {
    chest:    ChestExercises,
    lower:    LowerExercises,
    shoulder: ShoulderExercises,
    back:     BackExercises,
    arm:      ArmExercises,
    full:     FullExercises,
  };

  const renderList = () => {
    if (selectedPart === "all") {
      const allKeys = ["chest","lower","shoulder","back","arm","full"];
      return (
        <>
          {allKeys.map((key) => {
            const Comp = componentMap[key];
            const title = { chest: "가슴", lower: "하체", shoulder: "어깨", back: "등", arm: "팔", full: "전신" }[key];
            return (
              <section key={key} style={{ marginBottom: 24 }}>
                <h3 className="section-title" style={{ margin: "8px 0 12px" }}>{title}</h3>
                {Comp ? (
                  <Comp onSelect={setSelectedExercise} />
                ) : (
                  <GenericList partKey={key} onSelect={setSelectedExercise} />
                )}
              </section>
            );
          })}
        </>
      );
    }

    const Comp = componentMap[selectedPart];
    if (Comp) return <Comp onSelect={setSelectedExercise} />;
    return <GenericList partKey={selectedPart} onSelect={setSelectedExercise} />;
  };

  return (
    <main className="page-wrap">
      <h2 className="page-title">운동(Exercise)</h2>

      {/* 부위 필터 버튼 */}
      <div className="part-buttons" style={{ marginBottom: 14, display: "flex", gap: 8, flexWrap: "wrap" }}>
        {parts.map((p) => (
          <button
            key={p.key}
            className={`part-btn ${selectedPart === p.key ? "active" : ""}`}
            onClick={() => {
              setSelectedExercise(null);
              setSelectedPart(p.key);
              window.scrollTo(0, 0);
            }}
          >
            {p.label}
          </button>
        ))}
      </div>

      {/* 상세 or 목록 */}
      {selectedExercise ? (
        <ExerciseDetail data={selectedExercise} onClose={() => setSelectedExercise(null)} />
      ) : (
        renderList()
      )}
    </main>
  );
}
