import React, { useState } from "react";
import "./App.css";

/* ===== 유틸: 생년월일 문자열을 YYYY-MM-DD로 정규화 ===== */
function normalizeBirth(input) {
  if (!input) return null;
  const s = String(input).replace(/[^0-9]/g, "");
  if (s.length === 8) return `${s.slice(0,4)}-${s.slice(4,6)}-${s.slice(6,8)}`;
  return input; // 이미 YYYY-MM-DD 형태면 그대로
}

/* ===== 2단계: 운동 계기 ===== */
function ReasonsView() {
  const go = (reason) => {
    localStorage.setItem("exerciseReason", reason);
    window.location.href = "/main";
  };
  return (
    <div className="wrap">
      <h2 className="title">운동하게 된 계기</h2>
      <div className="reasons-grid">
        <button onClick={() => go("건강이 걱정돼서")}>건강이 걱정돼서</button>
        <button onClick={() => go("스트레스 해소")}>스트레스 해소</button>
        <button onClick={() => go("근력 강화")}>근력 강화</button>
        <button onClick={() => go("체중 감량")}>체중 감량</button>
      </div>
    </div>
  );
}

/* ===== 3단계: 메인 ===== */
function MainView() {
  const reason = localStorage.getItem("exerciseReason") || "선택 안 함";
  return (
    <div className="wrap">
      <h2 className="title">메인화면</h2>
      <p>
        시작 계기: <strong>{reason}</strong>
      </p>
      <button className="check-btn" onClick={() => (window.location.href = "/")}>
        ← 회원가입으로
      </button>
    </div>
  );
}

/* ===== 1단계: 회원가입 페이지 ===== */
function RegisterPage() {
  const [form, setForm] = useState({
    name: "",
    nickname: "",
    username: "",
    password: "",
    confirm: "",
    gender: "MALE",
    birth: "",
    height: "",
    weight: "",
  });

  const [nickAvail, setNickAvail] = useState(null); // true/false/null
  const [idAvail, setIdAvail] = useState(null);
  const [checkingNick, setCheckingNick] = useState(false);
  const [checkingId, setCheckingId] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  const pwMatch = form.password && form.password === form.confirm;

  const onChange = (e) => {
    const { name, value } = e.target;
    setForm((f) => ({ ...f, [name]: value }));
    if (name === "nickname") setNickAvail(null);
    if (name === "username") setIdAvail(null);
  };

  // 닉네임 중복확인
  const checkNickname = async () => {
    const nickname = form.nickname?.trim();
    if (!nickname) return alert("닉네임을 입력하세요.");
    try {
      setCheckingNick(true);
      const r = await fetch(
        `http://localhost:8080/api/auth/check-nickname?nickname=${encodeURIComponent(
          nickname
        )}`
      );
      if (!r.ok) throw new Error(`HTTP ${r.status}`);
      const j = await r.json(); // { available: boolean }
      setNickAvail(!!j.available);
    } catch (e) {
      console.error(e);
      setNickAvail(null);
      alert("닉네임 중복확인 중 오류가 발생했습니다. (서버 실행 여부 확인)");
    } finally {
      setCheckingNick(false);
    }
  };

  // 아이디 중복확인
  const checkUsername = async () => {
    const username = form.username?.trim();
    if (!username) return alert("아이디를 입력하세요.");
    try {
      setCheckingId(true);
      const r = await fetch(
        `http://localhost:8080/api/auth/check-username?username=${encodeURIComponent(
          username
        )}`
      );
      if (!r.ok) throw new Error(`HTTP ${r.status}`);
      const j = await r.json(); // { available: boolean }
      setIdAvail(!!j.available);
    } catch (e) {
      console.error(e);
      setIdAvail(null);
      alert("아이디 중복확인 중 오류가 발생했습니다. (서버 실행 여부 확인)");
    } finally {
      setCheckingId(false);
    }
  };

  // ✅ 회원가입 저장 → 성공 시 /reasons 로 이동
  const handleNext = async (e) => {
    e.preventDefault();
    if (!form.name || !form.username || !form.password) {
      alert("이름, 아이디, 비밀번호는 필수입니다.");
      return;
    }
    if (!pwMatch) {
      alert("비밀번호가 일치하지 않습니다.");
      return;
    }

    const payload = {
      name: form.name?.trim() || null,
      nickname: form.nickname?.trim() || null,
      username: form.username?.trim(),
      password: form.password, // 데모: 평문 (실서비스는 서버에서 해시)
      gender: form.gender || "MALE",
      birth: normalizeBirth(form.birth),
      height: form.height ? Number(form.height) : null,
      weight: form.weight ? Number(form.weight) : null,
    };

    try {
      setSubmitting(true);
      const r = await fetch("http://localhost:8080/api/auth/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      if (!r.ok) {
        const msg = await r.text();
        throw new Error(`회원가입 실패: ${r.status} ${msg}`);
      }
      // 성공 → 다음 화면
      window.location.href = "/reasons";
    } catch (err) {
      console.error(err);
      alert(err.message || "회원가입 중 오류가 발생했습니다.");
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
          <button
            type="button"
            className="check-btn"
            onClick={checkNickname}
            disabled={checkingNick}
            aria-busy={checkingNick}
          >
            {checkingNick ? "확인중..." : "중복확인"}
          </button>
        </div>
        {nickAvail === true && <div className="msg ok">사용 가능한 닉네임입니다.</div>}
        {nickAvail === false && <div className="msg bad">사용할 수 없는 닉네임입니다.</div>}

        <label className="label">아이디</label>
        <div className="withBtn">
          <input className="input" name="username" value={form.username} onChange={onChange} />
          <button
            type="button"
            className="check-btn"
            onClick={checkUsername}
            disabled={checkingId}
            aria-busy={checkingId}
          >
            {checkingId ? "확인중..." : "중복확인"}
          </button>
        </div>
        {idAvail === true && <div className="msg ok">사용 가능한 아이디입니다.</div>}
        {idAvail === false && <div className="msg bad">사용할 수 없는 아이디입니다.</div>}

        <label className="label">비밀번호</label>
        <input
          className="input"
          type="password"
          name="password"
          value={form.password}
          onChange={onChange}
        />

        <label className="label">비밀번호 확인</label>
        <input
          className="input"
          type="password"
          name="confirm"
          value={form.confirm}
          onChange={onChange}
        />
        {form.confirm &&
          (pwMatch ? (
            <div className="msg ok">일치합니다.</div>
          ) : (
            <div className="msg bad">비밀번호가 일치하지 않습니다.</div>
          ))}

        <label className="label">성별</label>
        <div className="radios">
          <label>
            <input
              type="radio"
              name="gender"
              value="MALE"
              checked={form.gender === "MALE"}
              onChange={onChange}
            />{" "}
            남성
          </label>
          <label>
            <input
              type="radio"
              name="gender"
              value="FEMALE"
              checked={form.gender === "FEMALE"}
              onChange={onChange}
            />{" "}
            여성
          </label>
        </div>

        <label className="label">생년월일</label>
        <input
          className="input"
          name="birth"
          placeholder="YYYY/MM/DD 또는 20010707"
          value={form.birth}
          onChange={onChange}
        />

        <label className="label">키(cm)</label>
        <input
          className="input"
          type="number"
          name="height"
          value={form.height}
          onChange={onChange}
        />

        <label className="label">몸무게(kg)</label>
        <input
          className="input"
          type="number"
          name="weight"
          value={form.weight}
          onChange={onChange}
        />

        <div className="actions">
          <button
            className="submit"
            type="submit"
            disabled={submitting || !form.name || !form.username || !form.password || !pwMatch}
          >
            {submitting ? "저장중..." : "다음단계"}
          </button>
        </div>
      </form>
    </div>
  );
}

/* ===== 라우팅 전용 루트 ===== */
export default function App() {
  const path = typeof window !== "undefined" ? window.location.pathname : "/";
  if (path === "/reasons") return <ReasonsView />;
  if (path === "/main") return <MainView />;
  return <RegisterPage />;
}
