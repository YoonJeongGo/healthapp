// src/App.js
import React, { useEffect, useMemo, useState } from "react";
import "./App.css";
import MyInfoPage from "./pages/MyInfoPage";

// 메인 4페이지
import TrainingPage from "./pages/TrainingPage";
import CustomPage   from "./pages/CustomPage";
import ExercisePage from "./pages/ExercisePage";
import ReportPage   from "./pages/ReportPage";

// 기존 하위 화면(그대로 유지)
import ProgramPlanner from "./pages/ProgramPlanner";
import PlanOverview   from "./pages/PlanOverview";
// import DayDetail   // ← 이 파일은 쓰지 않음(아래 인라인 DayDetail을 사용)

// 커스텀 빌더(세트 구성) 추가
import CustomBuilder  from "./pages/CustomBuilder";
import CustomSetPage  from "./pages/CustomSetPage";

// 사용자별 저장 헬퍼
import {
  setCurrentUser,
  clearCurrentUser,
  migrateLegacyToUser,
  getDisplayName
} from "./utils/userStorage";

/* 유틸: 생년월일 YYYYMMDD → YYYY-MM-DD */
function normalizeBirth(input) {
  if (!input) return null;
  const s = String(input).replace(/[^0-9]/g, "");
  if (s.length === 8) return `${s.slice(0,4)}-${s.slice(4,6)}-${s.slice(6,8)}`;
  return input;
}

/* 아주 단순 라우터 (react-router-dom 없이) */
function useRouter() {
  const [path, setPath] = useState(window.location.pathname || "/");
  useEffect(() => {
    const onPop = () => setPath(window.location.pathname || "/");
    window.addEventListener("popstate", onPop);
    return () => window.removeEventListener("popstate", onPop);
  }, []);
  const push = (to) => {
    if (to !== window.location.pathname) {
      window.history.pushState({}, "", to);
      setPath(to);
      window.scrollTo(0, 0);
      window.dispatchEvent(new Event("route-change"));
    }
  };
  return { path, push };
}

/* ===== 공통 상수/도우미 ===== */
const DAYS = ["월", "화", "수", "목", "금", "토"];
const PARTS = ["가슴", "하체", "어깨", "등", "팔", "전신"];
const PROGRAM_NAME = {
  hypertrophy: "근육 만들기",
  endurance:   "근지구력 UP",
  strength:    "근력 증가",
  sculpt:      "바디 스컬프팅",
};

// 간단 추천 엔진: 훈련타입+부위 → 5개 추천
function recommend(type, part) {
  const base = {
    가슴:  ["벤치프레스", "인클라인 덤벨 프레스", "케이블 크로스", "딥스", "푸쉬업"],
    하체:  ["스쿼트 바벨", "레그프레스", "룩스(루마니안 데드리프트)", "글루트 햄 레이즈", "레그 익스텐션"],
    어깨:  ["덤벨 숄더 프레스", "사이드 레터럴 레이즈", "벤트오버 리어델트", "업라이트 로우", "페이스풀"],
    등:    ["바벨 로우", "랫 풀다운", "시티드 로우", "풀업", "하이퍼익스텐션"],
    팔:    ["바벨 컬", "해머 컬", "트라이셉스 푸쉬다운", "오버헤드 익스텐션", "벤치 딥스"],
    전신:  ["케틀벨 스윙", "덤벨 스쿼트 투 프레스", "버피", "마운틴 클라이머", "로잉 머신 10분"],
  };

  const tweak = {
    hypertrophy: (arr) => arr.map(n => n.replace(/$/, "")), // 8~12회 영역 가정
    endurance:   (arr) => (part === "전신" ? arr : ["버피", "마운틴 클라이머", "스쿼트", "푸쉬업", "로잉 머신 10분"]),
    strength:    (arr) => arr.map(n => n.replace(/$/, "(고중량 3~5회)")),
    sculpt:      (arr) => arr.map(n => n.replace(/$/, "(펌핑 12~15회)")),
  };

  const picked = (base[part] || []).slice(0, 5);
  return (tweak[type] ? tweak[type](picked) : picked).slice(0, 5);
}

/* ===== 헤더 ===== */
function Header({ push }) {
  const [loginName, setLoginName] = useState(getDisplayName());

  useEffect(() => {
    const sync = () => setLoginName(getDisplayName());
    window.addEventListener("storage", sync);
    window.addEventListener("login-change", sync);
    window.addEventListener("route-change", sync);
    return () => {
      window.removeEventListener("storage", sync);
      window.removeEventListener("login-change", sync);
      window.removeEventListener("route-change", sync);
    };
  }, []);

  const goHome = () => push("/");
  const logout = async () => {
    try {
      await fetch("http://localhost:8080/api/auth/logout", {
        method: "POST",
        credentials: "include",
      }).catch(() => {});
    } finally {
      clearCurrentUser();
      window.dispatchEvent(new Event("login-change"));
      push("/");
    }
  };

  return (
    <header className="header centered-header">
      <h1 className="brand" onClick={goHome}>스마트 피트니스</h1>

      <nav className="nav right-nav">
        {!loginName ? (
          <>
            <button className="link" onClick={() => push("/register")}>회원가입</button>
            <button className="link" onClick={() => push("/login")}>로그인</button>
          </>
        ) : (
          <>
            <span className="welcome"><strong>{loginName}</strong>님 환영합니다!</span>
            <button className="link" onClick={() => push("/profile")}>내정보</button>
            <button className="link" onClick={logout}>로그아웃</button>
          </>
        )}
      </nav>
    </header>
  );
}

/* ===== 홈 ===== */
function Home({ push }) {
  const items = [
    { key: "training", label: "훈련(Training)",          colorClass: "green",  to: "/training" },
    { key: "custom",   label: "커스텀(Customization)",    colorClass: "blue",   to: "/custom" },
    { key: "exercise", label: "운동(Exercise)",           colorClass: "violet", to: "/exercise" },
    { key: "report",   label: "리포트(Report)",           colorClass: "peach",  to: "/report" },
    // ✅ 유산소 버튼 추가
    { key: "cardio",   label: "유산소(Cardio)",           colorClass: "orange", to: "/cardio" },
  ];

  return (
    <main className="home-wrap">
      <div className="panel-stack">
        {items.map(it => (
          <button
            key={it.key}
            className={`panel-btn ${it.colorClass}`}
            onClick={() => push(it.to)}
          >
            {it.label}
          </button>
        ))}
      </div>
    </main>
  );
}

/* ===== 일반 페이지 (플레이스홀더) ===== */
const Screen = ({ title }) => (
  <main className="page-wrap">
    <h2 className="page-title">{title}</h2>
    <p className="hint">이 화면의 상세 UI는 이후에 채워넣으면 됩니다.</p>
  </main>
);

/* ===== 유산소(Cardio) 페이지 ===== */
function CardioPage() {
  const cardioTypes = [
    { id: "treadmill", name: "런닝머신",   desc: "속도와 경사를 조절하는 기본 유산소" },
    { id: "running",   name: "실외 러닝", desc: "실외에서 하는 조깅/런닝" },
    { id: "walking",   name: "걷기",      desc: "저강도, 초보자용 유산소" },
    { id: "bike",      name: "사이클",    desc: "무릎 부담이 적은 하체 중심 유산소" },
    { id: "row",       name: "로잉머신",  desc: "전신 사용, 상·하체 균형 유산소" },
    { id: "stairs",    name: "계단 오르기", desc: "강도가 높은 하체·심폐 운동" },
  ];

  const [selectedType, setSelectedType] = useState("treadmill");
  const [minutes,      setMinutes]      = useState(20);
  const [intensity,    setIntensity]    = useState("normal");
  const [weight,       setWeight]       = useState(70);

  // 간단 MET 값 (대략적인 값)
  const MET_MAP = {
    treadmill: 7,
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
              className={`cardio-type-item ${selectedType === c.id ? "selected" : ""}`}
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

      {/* 3. 예상 칼로리 표시 */}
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

/* ===== 회원가입 ===== */
function RegisterPage({ push }) {
  const [form, setForm] = useState({
    name: "", nickname: "", username: "",
    password: "", confirm: "", gender: "MALE",
    birth: "", height: "", weight: ""
  });
  const [nickAvail, setNickAvail] = useState(null);
  const [idAvail, setIdAvail]     = useState(null);
  const [checkingNick, setCheckingNick] = useState(false);
  const [checkingId, setCheckingId]     = useState(false);
  const [submitting, setSubmitting]     = useState(false);

  const pwMatch = form.password && form.password === form.confirm;

  const onChange = (e) => {
    const { name, value } = e.target;
    setForm((f) => ({ ...f, [name]: value }));
    if (name === "nickname") setNickAvail(null);
    if (name === "username") setIdAvail(null);
  };

  const checkNickname = async () => {
    const nickname = form.nickname?.trim();
    if (!nickname) return alert("닉네임을 입력하세요.");
    try {
      setCheckingNick(true);
      const r = await fetch(`http://localhost:8080/api/auth/check-nickname?nickname=${encodeURIComponent(nickname)}`);
      if (!r.ok) throw new Error(`HTTP ${r.status}`);
      const j = await r.json();
      setNickAvail(!!j.available);
    } catch (e) {
      console.error(e);
      alert("닉네임 중복확인 중 오류가 발생했습니다.");
    } finally {
      setCheckingNick(false);
    }
  };

  const checkUsername = async () => {
    const username = form.username?.trim();
    if (!username) return alert("아이디를 입력하세요.");
    try {
      setCheckingId(true);
      const r = await fetch(`http://localhost:8080/api/auth/check-username?username=${encodeURIComponent(username)}`);
      if (!r.ok) throw new Error(`HTTP ${r.status}`);
      const j = await r.json();
      setIdAvail(!!j.available);
    } catch (e) {
      console.error(e);
      alert("아이디 중복확인 중 오류가 발생했습니다.");
    } finally {
      setCheckingId(false);
    }
  };

  const handleNext = async (e) => {
    e.preventDefault();
    if (!form.name || !form.username || !form.password) return alert("이름, 아이디, 비밀번호는 필수입니다.");
    if (!pwMatch) return alert("비밀번호가 일치하지 않습니다.");

    const payload = {
      name: form.name?.trim() || null,
      nickname: form.nickname?.trim() || null,
      username: form.username?.trim(),
      password: form.password,
      gender: form.gender || "MALE",
      birth: normalizeBirth(form.birth),
      height: form.height ? Number(form.height) : null,
      weight: form.weight ? Number(form.weight) : null
    };

    try {
      setSubmitting(true);
      const r = await fetch("http://localhost:8080/api/auth/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        credentials: "include",
        body: JSON.stringify(payload)
      });
      if (!r.ok) throw new Error(`회원가입 실패: ${r.status} ${await r.text()}`);

      const userId = (form.username?.trim() || "guest");
      const displayName = (form.nickname?.trim() || form.name?.trim() || userId || "회원");
      setCurrentUser(userId, displayName);
      migrateLegacyToUser(userId);
      window.dispatchEvent(new Event("login-change"));

      push("/");
    } catch (err) {
      console.error(err);
      alert(err.message || "회원가입 중 오류");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="wrap">
      <h2 className="title">회원가입</h2>

      <form className="grid" onSubmit={handleNext}>
        <label className="label">이름</label>
        <input className="input" name="name" value={form.name} onChange={onChange} />

        <label className="label">닉네임</label>
        <div className="withBtn">
          <input className="input" name="nickname" value={form.nickname} onChange={onChange} />
          <button type="button" className="check-btn" onClick={checkNickname} disabled={checkingNick} aria-busy={checkingNick}>
            {checkingNick ? "확인중..." : "중복확인"}
          </button>
        </div>
        {nickAvail === true  && <div className="msg ok">사용 가능한 닉네임입니다.</div>}
        {nickAvail === false && <div className="msg bad">사용할 수 없는 닉네임입니다.</div>}

        <label className="label">아이디</label>
        <div className="withBtn">
          <input className="input" name="username" value={form.username} onChange={onChange} />
          <button type="button" className="check-btn" onClick={checkUsername} disabled={checkingId} aria-busy={checkingId}>
            {checkingId ? "확인중..." : "중복확인"}
          </button>
        </div>
        {idAvail === true  && <div className="msg ok">사용 가능한 아이디입니다!</div>}
        {idAvail === false && <div className="msg bad">이미 사용 중인 아이디입니다.</div>}

        <label className="label">비밀번호</label>
        <input className="input" type="password" name="password" value={form.password} onChange={onChange} />

        <label className="label">비밀번호 확인</label>
        <input className="input" type="password" name="confirm" value={form.confirm} onChange={onChange} />
        {form.confirm && (form.password === form.confirm
          ? <div className="msg ok">일치합니다.</div>
          : <div className="msg bad">비밀번호가 일치하지 않습니다.</div>)}

        <label className="label">성별</label>
        <div className="radios">
          <label><input type="radio" name="gender" value="MALE"   checked={form.gender === "MALE"}   onChange={onChange}/> 남성</label>
          <label><input type="radio" name="gender" value="FEMALE" checked={form.gender === "FEMALE"} onChange={onChange}/> 여성</label>
        </div>

        <label className="label">생년월일</label>
        <input className="input" name="birth" placeholder="YYYY/MM/DD 또는 20010707" value={form.birth} onChange={onChange} />

        <label className="label">키(cm)</label>
        <input className="input" type="number" name="height" value={form.height} onChange={onChange} />

        <label className="label">몸무게(kg)</label>
        <input className="input" type="number" name="weight" value={form.weight} onChange={onChange} />

        <div className="actions">
          <button className="submit" type="submit"
                  disabled={submitting || !form.name || !form.username || !form.password || form.password !== form.confirm}>
            {submitting ? "저장중..." : "가입하기"}
          </button>
        </div>
      </form>
    </div>
  );
}

/* ===== 로그인 (세션 검증 포함) ===== */
function LoginPage({ push }) {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [busy,     setBusy]     = useState(false);

  const goto = (to) => (typeof push === "function" ? push(to) : (window.location.href = to));

  const finishLogin = (userPayload) => {
    const serverId   = userPayload?.id || userPayload?.userId || userPayload?.username || username;
    const serverName = userPayload?.nickname || userPayload?.name || userPayload?.displayName || serverId;
    const userId = String(serverId).trim();
    const name   = String(serverName).trim();
    setCurrentUser(userId, name);
    migrateLegacyToUser(userId);
    window.dispatchEvent(new Event("login-change"));
    goto("/");
  };

  const doLogin = async () => {
    const u = username.trim();
    const p = password;
    if (!u || !p) return alert("아이디와 비밀번호를 입력하세요.");

    try {
      setBusy(true);
      const r = await fetch("http://localhost:8080/api/auth/login", {
        method: "POST",
        credentials: "include",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ username: u, password: p }),
      });

      if (!r.ok) {
        if (r.status === 401) return alert("아이디 혹은 비밀번호가 올바르지 않습니다.");
        if (r.status === 404) {
          if (window.confirm("회원정보가 없습니다. 회원가입 하시겠어요?")) goto("/register");
          return;
        }
        const txt = await r.text().catch(() => "");
        alert(`로그인 실패 (HTTP ${r.status}) ${txt || ""}`);
        return;
      }

      const meRes = await fetch("http://localhost:8080/api/auth/me", {
        method: "GET",
        credentials: "include",
      });

      if (!meRes.ok) {
        if (meRes.status === 401) {
          alert("세션 확인에 실패했습니다. 다시 로그인해 주세요.");
          return;
        }
        const txt = await meRes.text().catch(() => "");
        alert(`세션 확인 실패 (HTTP ${meRes.status}) ${txt || ""}`);
        return;
      }

      const me = await meRes.json().catch(() => null);
      if (!me || !(me.id || me.username || me.userId)) {
        alert("회원정보 응답이 올바르지 않습니다. 백엔드 /api/auth/me 응답 스키마를 확인해 주세요.");
        return;
      }

      finishLogin(me);

    } catch (e) {
      console.error(e);
      alert("서버에 접속할 수 없습니다. 잠시 후 다시 시도해 주세요.");
    } finally {
      setBusy(false);
    }
  };

  const onKeyDown = (e) => { if (e.key === "Enter") doLogin(); };

  return (
    <main className="page-wrap" style={{ display: "flex", justifyContent: "center" }}>
      <div className="card" style={{ width: 420, padding: 24 }}>
        <h2 className="title" style={{ marginBottom: 18, fontSize: 24 }}>로그인</h2>

        <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
          <input
            className="input"
            placeholder="아이디"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            onKeyDown={onKeyDown}
          />
          <input
            className="input"
            type="password"
            placeholder="비밀번호"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            onKeyDown={onKeyDown}
          />
          <button className="submit" onClick={doLogin} disabled={busy} style={{ height: 44, marginTop: 8 }}>
            {busy ? "로그인중..." : "로그인"}
          </button>
        </div>
      </div>
    </main>
  );
}

/* ===== 요일/부위 선택 화면 ===== */
function DaySelect({ push, type, selected, setSelected }) {
  const title = PROGRAM_NAME[type] || "훈련";
  const btnStyle = {
    border: "1px solid #888", borderRadius: 8,
    background: "#eef2f7", padding: "10px 16px",
    fontWeight: 700, cursor: "pointer",
  };
  const activeStyle = { background: "#3e6acb", color: "white", borderColor: "#2f57a8" };
  const dayBadge = {
    width: 72, height: 72, borderRadius: "50%",
    display: "flex", alignItems: "center", justifyContent: "center",
    border: "2px solid #7d8fb3", background: "#eef3ff",
    fontSize: 22, fontWeight: 700, marginLeft: 24,
  };
  const rowWrap = {
    display: "grid",
    gridTemplateColumns: "120px 1fr",
    alignItems: "center",
    gap: 16,
    padding: "16px 12px",
    background: "#e9f0fb",
    borderBottom: "1px solid #c9d6ee",
  };

  const allChosen = useMemo(
    () => DAYS.every(d => !!selected[d]),
    [selected]
  );

  const pick = (day, part) => {
    const next = { ...selected, [day]: part };
    setSelected(next);
    // 저장(새로고침 대비)
    localStorage.setItem(`weekParts:${type}`, JSON.stringify(next));
  };

  const start = () => {
    if (!allChosen) return;
    push(`/training/${type}/week`);
  };

  return (
    <main className="page-wrap">
      <h1 className="title">{title} – 요일 선택</h1>
      <div style={{ maxWidth: 940, margin: "0 auto" }}>
        {DAYS.map((d) => (
          <div key={d} style={rowWrap}>
            <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
              <div style={dayBadge}>{d}</div>
            </div>

            <div>
              <div style={{ marginBottom: 8, color: "#334", fontWeight: 600 }}>부위별 선택</div>
              <div style={{ display: "flex", gap: 10, flexWrap: "wrap" }}>
                {PARTS.map((p) => {
                  const active = selected[d] === p;
                  return (
                    <button
                      key={p}
                      style={{ ...btnStyle, ...(active ? activeStyle : {}) }}
                      onClick={() => pick(d, p)}
                    >
                      {p}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        ))}

        <div style={{ display: "flex", justifyContent: "flex-end", padding: "16px 12px" }}>
          <button
            onClick={start}
            disabled={!allChosen}
            style={{
              background: allChosen ? "#3e6acb" : "#a9b8de",
              color: "white", border: "none",
              padding: "12px 28px", borderRadius: 8, fontSize: 18, fontWeight: 700,
              cursor: allChosen ? "pointer" : "not-allowed"
            }}
          >
            시작
          </button>
        </div>
      </div>
    </main>
  );
}

/* ===== 주간 개요(요일별 부위 화면) ===== */
function WeekOverview({ push, type, selected }) {
  const title = PROGRAM_NAME[type] || "훈련";
  const row = { display: "grid", gridTemplateColumns: "80px 1fr 140px", gap: 12, padding: "12px 10px", borderBottom: "1px solid #d7dce8", alignItems: "center" };
  const badge = { width: 48, height: 48, borderRadius: "50%", background: "#eef3ff", border: "2px solid #7d8fb3", display: "flex", alignItems: "center", justifyContent: "center", fontWeight: 700 };

  return (
    <main className="page-wrap">
      <h1 className="title">{title} – 요일별 부위</h1>
      <div style={{ maxWidth: 840, margin: "0 auto" }}>
        {DAYS.map((d) => (
          <div key={d} style={row}>
            <div style={badge}>{d}</div>
            <div style={{ fontWeight: 700 }}>{selected[d] || "-"}</div>
            <div style={{ textAlign: "right" }}>
              <button
                className="btn"
                onClick={() => push(`/training/${type}/days/${encodeURIComponent(d)}/${encodeURIComponent(selected[d])}`)}
                disabled={!selected[d]}
              >
                상세 보기
              </button>
            </div>
          </div>
        ))}
      </div>
    </main>
  );
}

/* ===== 일자 상세(추천운동 5개) ===== */
function DayDetailInline({ push, type, day, part }) {
  const title = PROGRAM_NAME[type] || "훈련";
  const list = recommend(type, part);

  const row = { display: "grid", gridTemplateColumns: "110px 1fr", borderBottom: "1px solid #c9d6ee", alignItems: "center" };
  const cell = { padding: "14px 12px" };
  const badge = { width: 72, height: 72, borderRadius: "50%", background: "#eef3ff", border: "2px solid #7d8fb3", display: "flex", alignItems: "center", justifyContent: "center", fontWeight: 700 };

  return (
    <main className="page-wrap">
      <h1 className="title">{title}</h1>

      <div style={{ ...row }}>
        <div style={{ ...cell, display: "flex", justifyContent: "center" }}><div style={badge}>{day}</div></div>
        <div style={{ ...cell, fontWeight: 700 }}>
          오늘은 <strong>{part}</strong>를 하는 날이네요!<br/>
          운동 {list.length}개!
        </div>
      </div>

      {list.map((name, idx) => (
        <div key={name} style={{ ...row }}>
          <div style={cell}></div>
          <div style={cell}>
            <div style={{ fontSize: 18, fontWeight: 700, textDecoration: "underline" }}>{name}</div>
            <div style={{ opacity: 0.8 }}>3세트 × 12회</div>
          </div>
        </div>
      ))}

      <div style={{ marginTop: 16 }}>
        <button className="link" onClick={() => push(`/training/${type}/week`)}>← 요일별 부위로</button>
      </div>
    </main>
  );
}

/* ===== 앱 루트 ===== */
export default function App() {
  const { path, push } = useRouter();

  // 선택 상태(요일→부위), 타입별로 로컬스토리지에 보존
  const [weekParts, setWeekParts] = useState(() => ({}));

  // 앱 구동 시 세션 유지 동기화
  useEffect(() => {
    (async () => {
      try {
        const res = await fetch("http://localhost:8080/api/auth/me", {
          credentials: "include",
        });
        if (res.ok) {
          const me = await res.json();
          const id = me?.id || me?.userId || me?.username;
          const name = me?.nickname || me?.name || id;
          if (id) {
            setCurrentUser(String(id), String(name || id));
            window.dispatchEvent(new Event("login-change"));
          }
        } else {
          clearCurrentUser();
          window.dispatchEvent(new Event("login-change"));
        }
      } catch {
        clearCurrentUser();
        window.dispatchEvent(new Event("login-change"));
      }
    })();
  }, []);

  // ======== 라우팅 매칭 헬퍼 ========
  const daySelectRegex     = /^\/training\/(hypertrophy|endurance|strength|sculpt)\/days$/;
  const weekOverviewRegex  = /^\/training\/(hypertrophy|endurance|strength|sculpt)\/week$/;
  const dayPartDetailRegex = /^\/training\/(hypertrophy|endurance|strength|sculpt)\/days\/([^/]+)\/([^/]+)$/;

  // 타입별 선택 상태 로딩/저장
  const getSelected = (type) => {
    const raw = localStorage.getItem(`weekParts:${type}`);
    let sel = null;
    try { sel = raw ? JSON.parse(raw) : null; } catch {}
    if (!sel) {
      sel = DAYS.reduce((acc, d) => (acc[d] = "", acc), {});
    }
    return sel;
  };

  let page;

  // ===== 메인 4대 메뉴 + 유산소 =====
  if (path === "/") page = <Home push={push} />;

  else if (path === "/training") page = <TrainingPage push={push} />;
  else if (path === "/custom")   page = <CustomPage push={push} />;
  else if (path === "/exercise") page = <ExercisePage />;
  else if (path === "/report")   page = <ReportPage />;

  // ✅ 유산소 경로
  else if (path === "/cardio")   page = <CardioPage />;

  // ===== 커스텀 빌더 =====
  else if (path === "/custom/set")   page = <CustomSetPage />;
  else if (path === "/custom/build") page = <CustomBuilder />;

  // ===== (신규) 요일 선택
  else if (daySelectRegex.test(path)) {
    const m = path.match(daySelectRegex);
    const type = m?.[1];

    // 타입별 선택 상태를 state로 연결
    const sel = getSelected(type);
    page = (
      <DaySelect
        push={push}
        type={type}
        selected={sel}
        setSelected={(next) => {
          localStorage.setItem(`weekParts:${type}`, JSON.stringify(next));
          setWeekParts((s) => ({ ...s, [type]: next }));
          // re-render 유도
          window.dispatchEvent(new Event("route-change"));
        }}
      />
    );
  }

  // ===== (신규) 주간 개요(요일별 부위 화면)
  else if (weekOverviewRegex.test(path)) {
    const m = path.match(weekOverviewRegex);
    const type = m?.[1];
    const sel = getSelected(type);
    page = <WeekOverview push={push} type={type} selected={sel} />;
  }

  // ===== (신규) 요일+부위 상세
  else if (dayPartDetailRegex.test(path)) {
    const m = path.match(dayPartDetailRegex);
    const type = m?.[1];
    const day  = decodeURIComponent(m?.[2] || "");
    const part = decodeURIComponent(m?.[3] || "");
    page = <DayDetailInline push={push} type={type} day={day} part={part} />;
  }

  // ===== (호환) 기존 훈련 상세 진입 경로 유지 =====
  else if (path === "/training/hypertrophy") page = <ProgramPlanner push={push} mode="hypertrophy" />;
  else if (path === "/training/endurance")   page = <ProgramPlanner push={push} mode="endurance" />;
  else if (path === "/training/strength")    page = <ProgramPlanner push={push} mode="strength" />;
  else if (path === "/training/sculpt")      page = <ProgramPlanner push={push} mode="sculpt" />;

  else if (path === "/training/plan") page = <PlanOverview push={push} />;

  // (구) /training/plan/day/:day 호환(필요 시)
  else if (path.startsWith("/training/plan/day/")) {
    const day = decodeURIComponent(path.split("/").pop());
    // 옛 화면이 필요하면 여기서 다른 화면으로 연결
    page = <Screen title={`${day}요일 상세(이전 경로)`} />;
  }

  // ===== 계정 =====
  else if (path === "/register") page = <RegisterPage push={push} />;
  else if (path === "/login")    page = <LoginPage push={push} />;
  else if (path === "/profile")  page = <MyInfoPage push={push} />;

  // ===== 404 =====
  else                           page = <Screen title="페이지를 찾을 수 없습니다." />;

  return (
    <div className="app">
      <Header push={push} />
      {page}
    </div>
  );
}
