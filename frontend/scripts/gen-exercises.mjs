// scripts/gen-exercises.mjs
// Node 18+ 가정(Esm). 실행: node scripts/gen-exercises.mjs
import fs from "fs";
import path from "path";

const root = path.resolve(process.cwd(), "src", "exercises");

// ✅ 부위별 10개씩 (컴포넌트/파일명은 id, 화면 노출은 title 사용)
const DATA = {
  chest: [
    { id: "BenchPress",               title: "벤치프레스" },
    { id: "InclineBenchPress",        title: "인클라인 벤치프레스" },
    { id: "DumbbellFly",              title: "덤벨 플라이" },
    { id: "Dips",                     title: "딥스" },
    { id: "DeclineBenchPress",        title: "디클라인 벤치프레스" },
    { id: "PushUp",                   title: "푸쉬업" },
    { id: "ChestPressMachine",        title: "체스트 프레스 머신" },
    { id: "CableCrossover",           title: "케이블 크로스오버" },
    { id: "InclineDumbbellFly",       title: "인클라인 덤벨 플라이" },
    { id: "PecDeckFly",               title: "펙덱 플라이" },
  ],
  lower: [
    { id: "Squat",                    title: "스쿼트" },
    { id: "LegPress",                 title: "레그 프레스" },
    { id: "Lunge",                    title: "런지" },
    { id: "LegExtension",             title: "레그 익스텐션" },
    { id: "LegCurl",                  title: "레그 컬" },
    { id: "BulgarianSplitSquat",      title: "불가리안 스플릿 스쿼트" },
    { id: "HipThrust",                title: "힙 쓰러스트" },
    { id: "Deadlift",                 title: "데드리프트" },
    { id: "StepUp",                   title: "스텝업" },
    { id: "CalfRaise",                title: "카프 레이즈" },
  ],
  shoulder: [
    { id: "ShoulderPress",            title: "숄더 프레스" },
    { id: "DumbbellShoulderPress",    title: "덤벨 숄더 프레스" },
    { id: "SideLateralRaise",         title: "사이드 레터럴 레이즈" },
    { id: "FrontRaise",               title: "프론트 레이즈" },
    { id: "RearDeltFly",              title: "리어 델트 플라이" },
    { id: "UprightRow",               title: "업라이트 로우" },
    { id: "ArnoldPress",              title: "아놀드 프레스" },
    { id: "BarbellOverheadPress",     title: "바벨 오버헤드 프레스" },
    { id: "CableLateralRaise",        title: "케이블 레터럴 레이즈" },
    { id: "SmithMachineShoulderPress",title: "스미스 머신 숄더 프레스" },
  ],
  back: [
    { id: "Deadlift",                 title: "데드리프트" },
    { id: "PullUp",                   title: "풀업" },
    { id: "LatPulldown",              title: "랫풀다운" },
    { id: "BentOverRow",              title: "벤트오버 로우" },
    { id: "SeatedRow",                title: "시티드 로우" },
    { id: "TBarRow",                  title: "티바 로우" },
    { id: "OneArmDumbbellRow",        title: "원암 덤벨 로우" },
    { id: "FacePull",                 title: "페이스 풀" },
    { id: "CableRow",                 title: "케이블 로우" },
    { id: "Hyperextension",           title: "하이퍼익스텐션" },
  ],
  arm: [
    { id: "BarbellCurl",              title: "바벨 컬" },
    { id: "DumbbellAlternateCurl",    title: "덤벨 얼터네이트 컬" },
    { id: "HammerCurl",               title: "해머 컬" },
    { id: "PreacherCurl",             title: "프리처 컬" },
    { id: "ConcentrationCurl",        title: "컨센트레이션 컬" },
    { id: "TricepsPushdown",          title: "트라이셉스 푸쉬다운" },
    { id: "TricepsKickback",          title: "트라이셉스 킥백" },
    { id: "CloseGripBenchPress",      title: "클로즈 그립 벤치프레스" },
    { id: "OverheadTricepsExtension", title: "오버헤드 트라이셉스 익스텐션" },
    { id: "Dips",                     title: "딥스" },
  ],
  full: [
    { id: "Deadlift",                 title: "데드리프트" },
    { id: "CleanAndPress",            title: "클린 앤 프레스" },
    { id: "Snatch",                   title: "스내치" },
    { id: "BurpeeTest",               title: "버피 테스트" },
    { id: "KettlebellSwing",          title: "케틀벨 스윙" },
    { id: "MountainClimber",          title: "마운틴 클라이머" },
    { id: "SquatToPress",             title: "스쿼트 투 프레스" },
    { id: "StepUpToKneeRaise",        title: "스텝업 투 니레이즈" },
    { id: "PushUpToRow",              title: "푸쉬업 투 로우" },
    { id: "PlankToPushUp",            title: "플랭크 투 푸쉬업" },
  ],
};

// 개별 운동 컴포넌트 템플릿
const compTemplate = ({ id, title, part }) => `import React from "react";

/** ${title} (${part}) */
export default function ${id}({ onSelect }) {
  const data = {
    id: "${id}",
    name: "${title}",
    part: "${part}",
    sets: "3세트 × 10~12회",
    desc: "${title} 운동 설명을 입력하세요.",
  };
  return (
    <div className="row" style={{ background:"#f5f7fb", padding:10, cursor:"pointer" }}
         onClick={() => onSelect && onSelect(data)}>
      <strong>{data.name}</strong>
      <div style={{ fontSize:14, opacity:.8 }}>{data.sets}</div>
    </div>
  );
}
`;

// 부위별 “목록 컴포넌트” 템플릿 (ChestExercises.jsx 등)
const listTemplate = (part, items) => {
  const cap = capitalize(part);
  return `import React from "react";
${items.map(({ id }) => `import ${id} from "./${id}";`).join("\n")}

export default function ${cap}Exercises({ onSelect }) {
  return (
    <div className="plan-wrap">
      ${items.map(({ id }) => `<${id} onSelect={onSelect} />`).join("\n      ")}
    </div>
  );
}
`;
};

function capitalize(s){ return s.charAt(0).toUpperCase() + s.slice(1); }

// 생성 로직
fs.mkdirSync(root, { recursive: true });

for (const [part, items] of Object.entries(DATA)) {
  const dir = path.join(root, part);
  if (!fs.existsSync(dir)) fs.mkdirSync(dir, { recursive: true });

  // 10개 운동 컴포넌트
  for (const item of items) {
    const file = path.join(dir, `${item.id}.jsx`);
    if (!fs.existsSync(file)) {
      fs.writeFileSync(file, compTemplate({ ...item, part }), "utf8");
    }
  }

  // 부위별 목록 컴포넌트 (ChestExercises.jsx 등)
  const listName = `${capitalize(part)}Exercises.jsx`;
  const listFile = path.join(dir, listName);
  fs.writeFileSync(listFile, listTemplate(part, items), "utf8");
}

// 최상위 배럴 (src/exercises/index.js)
const barrel = `export { default as ChestExercises } from "./chest/ChestExercises";
export { default as LowerBodyExercises } from "./lower/LowerBodyExercises";
export { default as ShoulderExercises } from "./shoulder/ShoulderExercises";
export { default as BackExercises } from "./back/BackExercises";
export { default as ArmExercises } from "./arm/ArmExercises";
export { default as FullBodyExercises } from "./full/FullBodyExercises";
`;
fs.writeFileSync(path.join(root, "index.js"), barrel, "utf8");

console.log("✅ 생성 완료: src/exercises/* (60개 운동 + 6개 목록 + index.js)");
