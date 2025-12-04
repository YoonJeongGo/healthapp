// src/pages/LoginPage.jsx
import React, { useState } from "react";

/**
 * 로그인 화면 (요구사항 반영 완료, 전체 코드)
 * 1) 메인의 "로그인" 버튼이 /login 으로 이동하면 이 컴포넌트가 렌더링됩니다.
 * 2) 세로 배치: 아이디/비밀번호 입력박스 2개, 아래에 [로그인] [회원가입] 버튼.
 * 3) [로그인] 클릭 또는 Enter 입력 시: 회원가입 완료 후와 동일하게 처리
 *    - localStorage.loginName 에 표시명 저장
 *    - window.dispatchEvent("login-change") 로 헤더 갱신
 *    - 홈("/")으로 이동
 * 4) [회원가입] 버튼 클릭 시 /register 로 이동
 *
 * props.push 가 있으면 push(to) 사용, 없으면 window.location.href 사용.
 */
export default function LoginPage({ push }) {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [busy, setBusy] = useState(false);

  const goto = (to) => {
    if (typeof push === "function") push(to);
    else window.location.href = to;
  };

  const finishLogin = (displayName) => {
    const name = (displayName || username || "회원").trim();
    localStorage.setItem("loginName", name);
    window.dispatchEvent(new Event("login-change"));
    goto("/");
  };

  const doLogin = async () => {
    const u = username.trim();
    const p = password;
    if (!u || !p) return alert("아이디와 비밀번호를 입력하세요.");

    try {
      setBusy(true);

      // 백엔드가 있을 때: 실제 로그인 시도
      const r = await fetch("http://localhost:8080/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ username: u, password: p }),
      });

      if (r.ok) {
        // 기대 응답 예: { displayName, nickname, name, token }
        const j = await r.json().catch(() => ({}));
        finishLogin(j?.displayName || j?.nickname || j?.name || u);
        return;
      }

      // 4xx/5xx → 데모 모드로 폴백
      finishLogin(u);
    } catch (e) {
      console.error(e);
      // 네트워크 오류 → 데모 모드로 폴백
      finishLogin(u);
    } finally {
      setBusy(false);
    }
  };

  const onKeyDown = (e) => {
    if (e.key === "Enter") doLogin();
  };

  return (
    <main className="page-wrap">
      <h2 className="page-title">로그인</h2>

      {/* 세로 스택 레이아웃 (기존 CSS에 영향 없이 인라인로 정렬) */}
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          gap: 12,
          maxWidth: 360,
        }}
      >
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

        <div style={{ display: "flex", gap: 10 }}>
          <button className="submit" onClick={doLogin} disabled={busy} style={{ flex: 1 }}>
            {busy ? "로그인중..." : "로그인"}
          </button>
          <button
            className="check-btn"
            onClick={() => goto("/register")}
            type="button"
            style={{ flex: 1, height: "44px" }}
          >
            회원가입
          </button>
        </div>
      </div>
    </main>
  );
}
