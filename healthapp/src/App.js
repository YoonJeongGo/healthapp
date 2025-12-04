// src/App.js
import React, { useEffect, useState } from "react";
import "./App.css";
import MyInfoPage from "./pages/MyInfoPage";

// 메인 4페이지
import TrainingPage from "./pages/TrainingPage";
import CustomPage from "./pages/CustomPage";
import ExercisePage from "./pages/ExercisePage";
import ReportPage from "./pages/ReportPage";

// 훈련 하위 흐름
import ProgramPlanner from "./pages/ProgramPlanner";
import PlanOverview from "./pages/PlanOverview";
import DayDetail from "./pages/DayDetail";

/* ===== 간단 라우터 훅 ===== */
function useRouter() {
  const [path, setPath] = useState(window.location.pathname);

  useEffect(() => {
    const handlePopState = () => {
      setPath(window.location.pathname);
    };
    window.addEventListener("popstate", handlePopState);
    return () => window.removeEventListener("popstate", handlePopState);
  }, []);

  const push = (to) => {
    if (to !== path) {
      window.history.pushState({}, "", to);
      setPath(to);
    }
  };

  return { path, push };
}

/* ===== 공통 헤더 ===== */
function Header({ push, currentUser, onLogout }) {
  return (
    <header className="header">
      <div className="header-left" onClick={() => push("/")} role="button">
        <span className="logo">스마트 피트니스</span>
      </div>
      <div className="header-right">
        {!currentUser && (
          <>
            <button onClick={() => push("/register")}>회원가입</button>
            <button onClick={() => push("/login")}>로그인</button>
          </>
        )}
        {currentUser && (
          <>
            <span className="welcome">{currentUser.nickname}님 환영합니다!</span>
            <button onClick={() => push("/profile")}>내정보</button>
            <button onClick={onLogout}>로그아웃</button>
          </>
        )}
      </div>
    </header>
  );
}

/* ===== 메인 홈 화면 ===== */
function Home({ push }) {
  const items = [
    {
      key: "training",
      label: "훈련 (Training)",
      colorClass: "green",
      to: "/training",
    },
    {
      key: "custom",
      label: "커스텀 (Customization)",
      colorClass: "blue",
      to: "/custom",
    },
    {
      key: "exercise",
      label: "운동 (Exercise)",
      colorClass: "violet",
      to: "/exercise",
    },
    {
      key: "report",
      label: "리포트 (Report)",
      colorClass: "peach",
      to: "/report",
    },
    // ✅ 새로 추가된 유산소 버튼
    {
      key: "cardio",
      label: "유산소 (Cardio)",
      colorClass: "orange",
      to: "/cardio",
    },
  ];

  return (
    <main className="home">
      <h2 className="home-title">무엇을 도와드릴까요?</h2>
      <div className="home-grid">
        {items.map((item) => (
          <button
            key={item.key}
            className={`home-card ${item.colorClass}`}
            onClick={() => push(item.to)}
          >
            {item.label}
          </button>
        ))}
      </div>
    </main>
  );
}

/* ===== 유산소 페이지 ===== */
function CardioPage() {
  const cardioTypes = [
    { id: "treadmill", name: "런닝머신", desc: "속도와 경사를 조절하는 기본 유산소" },
    { id: "running", name: "실외 러닝", desc: "실외에서 하는 조깅/런닝" },
    { id: "walking", name: "걷기", desc: "저강도, 초보자용 유산소" },
    { id: "bike", name: "사이클", desc: "무릎 부담이 적은 하체 중심 유산소" },
    { id: "row", name: "로잉머신", desc: "전신 사용, 상·하체 균형 유산소" },
    { id: "stairs", name: "계단 오르기", desc: "강도가 높은 하체·심폐 운동" },
  ];

  const [selectedType, setSelectedType] = useState("treadmill");
  const [minutes, setMinutes] = useState(20);
  const [intensity, setIntensity] = useState("normal");
  const [weight, setWeight] = useState(70);

  // 간단 MET 값 (대략적인 값)
  const MET_MAP = {
    treadmill: 7, // 중간 속도 런닝
    running: 8,
    walking: 3.5,
    bike: 6,
    row: 7,
    stairs: 8,
  };

  const intensityFactor = intensity === "easy" ? 0.8 : intensity === "hard" ? 1.2 : 1.0;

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

/* ===== 일반 페이지 (플레이스홀더) ===== */
const Screen = ({ title }) => (
  <main className="page-wrap">
    <h2 className="page-title">{title}</h2>
    <p className="hint">이 화면의 상세 UI는 이후에 채워넣으면 됩니다.</p>
  </main>
);

/* ===== 회원가입 ===== */
function RegisterPage({ push }) {
  const [form, setForm] = useState({
    name: "",
    nickname: "",
    username: "",
    password: "",
  });
  const [message, setMessage] = useState("");

  const onChange = (e) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const onSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await fetch("/api/auth/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      if (res.ok) {
        setMessage("회원가입 성공! 로그인 페이지로 이동합니다.");
        setTimeout(() => push("/login"), 800);
      } else {
        const data = await res.json().catch(() => ({}));
        setMessage(data.message || "회원가입 실패");
      }
    } catch (err) {
      console.error(err);
      setMessage("서버 오류가 발생했습니다.");
    }
  };

  return (
    <main className="page-wrap auth-page">
      <h2 className="page-title">회원가입</h2>
      <form className="auth-form" onSubmit={onSubmit}>
        <label>
          이름
          <input
            name="name"
            value={form.name}
            onChange={onChange}
            required
          />
        </label>
        <label>
          닉네임
          <input
            name="nickname"
            value={form.nickname}
            onChange={onChange}
            required
          />
        </label>
        <label>
          아이디
          <input
            name="username"
            value={form.username}
            onChange={onChange}
            required
          />
        </label>
        <label>
          비밀번호
          <input
            type="password"
            name="password"
            value={form.password}
            onChange={onChange}
            required
          />
        </label>
        <button type="submit">가입하기</button>
      </form>
      {message && <p className="hint">{message}</p>}
    </main>
  );
}

/* ===== 로그인 ===== */
function LoginPage({ push, onLogin }) {
  const [form, setForm] = useState({
    username: "",
    password: "",
  });
  const [message, setMessage] = useState("");

  const onChange = (e) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const onSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await fetch("/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      if (res.ok) {
        const data = await res.json().catch(() => null);
        onLogin && onLogin(data);
        setMessage("로그인 성공!");
        setTimeout(() => push("/"), 500);
      } else {
        const data = await res.json().catch(() => ({}));
        setMessage(data.message || "로그인 실패");
      }
    } catch (err) {
      console.error(err);
      setMessage("서버 오류가 발생했습니다.");
    }
  };

  return (
    <main className="page-wrap auth-page">
      <h2 className="page-title">로그인</h2>
      <form className="auth-form" onSubmit={onSubmit}>
        <label>
          아이디
          <input
            name="username"
            value={form.username}
            onChange={onChange}
            required
          />
        </label>
        <label>
          비밀번호
          <input
            type="password"
            name="password"
            value={form.password}
            onChange={onChange}
            required
          />
        </label>
        <button type="submit">로그인</button>
      </form>
      {message && <p className="hint">{message}</p>}
    </main>
  );
}

/* ===== 헬스 체크(서버 상태) ===== */
function HealthCheck() {
  const [status, setStatus] = useState("요청 중...");

  useEffect(() => {
    const fetchHealth = async () => {
      try {
        const res = await fetch("/api/health");
        if (!res.ok) throw new Error();
        const data = await res.json();
        setStatus(`서버 상태: ${data.status || "UP"}`);
      } catch (e) {
        setStatus("서버에 연결할 수 없습니다.");
      }
    };
    fetchHealth();
  }, []);

  return (
    <main className="page-wrap">
      <h2 className="page-title">서버 상태 확인</h2>
      <p className="hint">{status}</p>
    </main>
  );
}

/* ===== 메인 App ===== */
function App() {
  const { path, push } = useRouter();
  const [currentUser, setCurrentUser] = useState(null);

  // 초기 로그인 상태 확인
  useEffect(() => {
    const checkMe = async () => {
      try {
        const res = await fetch("/api/auth/me");
        if (res.ok) {
          const data = await res.json();
          setCurrentUser(data);
        }
      } catch (e) {
        console.warn("auth/me 실패");
      }
    };
    checkMe();
  }, []);

  const handleLogout = async () => {
    try {
      await fetch("/api/auth/logout", { method: "POST" });
    } catch (e) {
      console.warn("logout 실패");
    }
    setCurrentUser(null);
    push("/");
  };

  let page;

  // 홈
  if (path === "/") page = <Home push={push} />;

  // 훈련 메인
  else if (path === "/training") page = <TrainingPage push={push} />;

  // 훈련 모드별 플래너 (/training/hypertrophy 등)
  else if (path.startsWith("/training/") && !path.startsWith("/training/plan")) {
    const mode = path.replace("/training/", "");
    page = <ProgramPlanner push={push} mode={mode} />;
  }

  // 주간 계획 요약
  else if (path === "/training/plan") page = <PlanOverview push={push} />;

  // 요일 상세 (/training/plan/day/월)
  else if (path.startsWith("/training/plan/day/")) {
    const day = decodeURIComponent(path.replace("/training/plan/day/", ""));
    page = <DayDetail push={push} day={day} />;
  }

  // 커스텀, 운동, 리포트
  else if (path === "/custom") page = <CustomPage push={push} />;
  else if (path === "/exercise") page = <ExercisePage />;
  else if (path === "/report") page = <ReportPage />;

  // ✅ 유산소
  else if (path === "/cardio") page = <CardioPage />;

  // 서버 헬스 체크(선택)
  else if (path === "/health") page = <HealthCheck />;

  // 회원가입 / 로그인 / 내정보
  else if (path === "/register") page = <RegisterPage push={push} />;
  else if (path === "/login")
    page = <LoginPage push={push} onLogin={setCurrentUser} />;
  else if (path === "/profile")
    page = <MyInfoPage push={push} currentUser={currentUser} />;

  // 404
  else page = <Screen title="페이지를 찾을 수 없습니다." />;

  return (
    <div className="app">
      <Header
        push={push}
        currentUser={currentUser}
        onLogout={handleLogout}
      />
      {page}
    </div>
  );
}

export default App;
