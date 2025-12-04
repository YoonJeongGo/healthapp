import React, { useEffect, useState } from "react";

export default function MyInfoPage() {
  const [info, setInfo] = useState(null);

  useEffect(() => {
    fetch("http://localhost:8080/api/auth/me", {
      credentials: "include",
    })
      .then((r) => {
        if (!r.ok) throw new Error("세션 없음");
        return r.json();
      })
      .then(setInfo)
      .catch(() => setInfo(null));
  }, []);

  if (!info) {
    return (
      <main className="page-wrap">
        <h2 className="page-title">내 정보</h2>
        <p>로그인이 필요합니다.</p>
      </main>
    );
  }

  return (
    <main className="page-wrap">
      <h2 className="page-title">내 정보</h2>

      <div
        className="card"
        style={{
          width: "500px",
          margin: "0 auto",
          padding: "20px 30px",
          display: "flex",
          flexDirection: "column",
          gap: "14px",
        }}
      >
        <div>
          <label className="label">이름</label>
          <input className="input" value={info.name || ""} readOnly />
        </div>

        <div>
          <label className="label">닉네임</label>
          <input className="input" value={info.nickname || ""} readOnly />
        </div>

        <div>
          <label className="label">아이디</label>
          <input className="input" value={info.username || ""} readOnly />
        </div>

        <div>
          <label className="label">성별</label>
          <div className="radios">
            <label>
              <input
                type="radio"
                checked={info.gender === "MALE"}
                readOnly
              />{" "}
              남성
            </label>
            <label>
              <input
                type="radio"
                checked={info.gender === "FEMALE"}
                readOnly
              />{" "}
              여성
            </label>
          </div>
        </div>

        <div>
          <label className="label">생년월일</label>
          <input
            className="input"
            value={info.birth || ""}
            readOnly
          />
        </div>

        <div>
          <label className="label">키(cm)</label>
          <input
            className="input"
            value={info.height ?? ""}
            readOnly
          />
        </div>

        <div>
          <label className="label">몸무게(kg)</label>
          <input
            className="input"
            value={info.weight ?? ""}
            readOnly
          />
        </div>
      </div>
    </main>
  );
}
