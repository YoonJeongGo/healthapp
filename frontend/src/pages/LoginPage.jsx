// frontend/src/pages/LoginPage.jsx
import React, { useState } from "react";

export default function LoginPage({ push }) {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [err, setErr] = useState(null);
  const [loading, setLoading] = useState(false);

  const doLogin = async (e) => {
    e.preventDefault();
    setErr(null);
    setLoading(true);

    try {
      // ✅ 배포/로컬 공통: 무조건 상대경로 /api 사용 (Vercel rewrite 타게)
      const res = await fetch("/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        credentials: "include",
        body: JSON.stringify({ username, password }),
      });

      if (!res.ok) {
        const data = await res.json().catch(() => ({}));
        throw new Error(data.message || "로그인 실패");
      }

      // 로그인 성공 후(쿠키 세션 생성) 사용자 정보 조회
      const meRes = await fetch("/api/auth/me", {
        method: "GET",
        credentials: "include",
      });

      if (!meRes.ok) {
        const txt = await meRes.text().catch(() => "");
        throw new Error(`세션 확인 실패 (HTTP ${meRes.status}) ${txt || ""}`);
      }

      const me = await meRes.json().catch(() => null);
      localStorage.setItem("me", JSON.stringify(me || {}));

      if (typeof push === "function") push("/");
      else window.location.href = "/";
    } catch (e2) {
      setErr(e2?.message || "로그인 실패");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ maxWidth: 360, margin: "40px auto" }}>
      <h2>로그인</h2>

      <form onSubmit={doLogin}>
        <div style={{ marginBottom: 12 }}>
          <input
            placeholder="아이디"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            style={{ width: "100%", padding: 8 }}
          />
        </div>

        <div style={{ marginBottom: 12 }}>
          <input
            placeholder="비밀번호"
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            style={{ width: "100%", padding: 8 }}
          />
        </div>

        {err && <div style={{ color: "red", marginBottom: 8 }}>{err}</div>}

        <button type="submit" disabled={loading} style={{ width: "100%", padding: 10 }}>
          {loading ? "로그인 중..." : "로그인"}
        </button>
      </form>
    </div>
  );
}
