// src/pages/CustomSetPage.jsx
import React, { useEffect, useMemo, useState } from "react";
import { ALL_EXERCISES } from "../data/allExercises";

export default function CustomSetPage() {
  const [summary, setSummary] = useState(null);

  const selectedIds = useMemo(() => {
    try {
      const raw = localStorage.getItem("customSelected");
      return raw ? JSON.parse(raw) : [];
    } catch { return []; }
  }, []);

  const selectedExercises = useMemo(() => {
    const map = new Map(ALL_EXERCISES.map((e) => [e.id, e]));
    return selectedIds.map((id) => map.get(id)).filter(Boolean);
  }, [selectedIds]);

  const [form, setForm] = useState({});

  useEffect(() => {
    const initial = {};
    for (const ex of selectedExercises)
      initial[ex.id] = [{ kg: "", reps: "" }];
    setForm(initial);
  }, [selectedExercises]);

  const addSet = (exId) => {
    setForm((prev) => ({
      ...prev,
      [exId]: [...(prev[exId] || []), { kg: "", reps: "" }],
    }));
  };

  const changeCell = (exId, idx, key, value) => {
    setForm((prev) => {
      const next = { ...prev };
      const arr = [...(next[exId] || [])];
      const onlyNum = value.replace(/[^0-9.]/g, "");
      arr[idx] = { ...arr[idx], [key]: onlyNum };
      next[exId] = arr;
      return next;
    });
  };

  const onSave = () => {
    const cleaned = {};
    for (const exId of Object.keys(form)) {
      cleaned[exId] = (form[exId] || []).filter(
        (s) => s.kg.trim() || s.reps.trim()
      );
    }
    setSummary(cleaned);
  };

  if (selectedExercises.length === 0) {
    return (
      <main className="page-wrap">
        <h2 className="page-title">세트 구성</h2>
        <div className="card">선택한 운동이 없습니다. 커스텀에서 다시 선택해주세요.</div>
      </main>
    );
  }

  return (
    <main className="page-wrap">
      <h2 className="page-title">세트 구성</h2>

      {selectedExercises.map((ex) => (
        <section key={ex.id} className="card" style={{ marginBottom: 12, padding: 14 }}>
          <div style={{ fontWeight: 800, marginBottom: 10 }}>{ex.name}</div>

          {(form[ex.id] || []).map((s, i) => (
            <div
              key={i}
              style={{
                display: "grid",
                gridTemplateColumns: "40px 1fr 1fr",
                gap: 10,
                marginBottom: 6,
                alignItems: "center",
              }}
            >
              <div>{i + 1}세트</div>
              <div style={{ display: "flex", gap: 6 }}>
                <input
                  className="input slim"
                  placeholder="무게"
                  value={s.kg}
                  onChange={(e) => changeCell(ex.id, i, "kg", e.target.value)}
                  style={{ width: 90 }}
                />
                <span>KG</span>
              </div>
              <div style={{ display: "flex", gap: 6 }}>
                <input
                  className="input slim"
                  placeholder="횟수"
                  value={s.reps}
                  onChange={(e) => changeCell(ex.id, i, "reps", e.target.value)}
                  style={{ width: 90 }}
                />
                <span>회</span>
              </div>
            </div>
          ))}

          <button
            onClick={() => addSet(ex.id)}
            style={{
              marginTop: 6,
              height: 36,
              borderRadius: 8,
              border: "1px solid #9eb4d6",
              background: "#eef3fb",
              fontWeight: 700,
              cursor: "pointer",
            }}
          >
            + 세트 추가
          </button>
        </section>
      ))}

      <div style={{ textAlign: "center", marginTop: 14 }}>
        <button
          onClick={onSave}
          style={{
            minWidth: 200,
            height: 44,
            borderRadius: 8,
            background: "#5b8def",
            color: "#fff",
            fontWeight: 900,
            border: 0,
          }}
        >
          저장
        </button>
      </div>

      {summary && (
        <section className="card" style={{ marginTop: 14 }}>
          <h3>저장된 구성</h3>
          {selectedExercises.map((ex) => {
            const sets = summary[ex.id] || [];
            return (
              <div key={ex.id} style={{ marginBottom: 8 }}>
                <strong>{ex.name}</strong>
                {sets.length === 0 ? (
                  <div className="hint">입력된 세트가 없습니다.</div>
                ) : (
                  <ul style={{ marginLeft: 16 }}>
                    {sets.map((s, i) => (
                      <li key={i}>
                        {i + 1}세트 — {s.kg || 0}kg × {s.reps || 0}회
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            );
          })}
        </section>
      )}
    </main>
  );
}
