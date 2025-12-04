import React from "react";

/** data: { name, part, desc, videoUrl } 를 기본으로 하지만
 *  하위 호환을 위해 title/description/video/embed 키도 지원 */
export default function ExerciseDetail({ data, onClose }) {
  if (!data) return null;

  const name = data.name || data.title || "";
  const part = data.part || "";
  const desc = data.desc ?? data.description ?? data.descText ?? "";
  const videoUrl = data.videoUrl ?? data.video ?? data.embed ?? "";

  return (
    <div className="card" style={{ padding: 18 }}>
      <h3 className="card-title" style={{ marginBottom: 10 }}>{name}</h3>
      {part && <div className="card-sub" style={{ marginBottom: 8 }}>{part}</div>}

      {desc && (
        <pre style={{ whiteSpace: "pre-wrap", lineHeight: 1.6, margin: "8px 0 12px" }}>
{desc}
        </pre>
      )}

      {videoUrl && (
        <div style={{ position: "relative", paddingTop: "56.25%", borderRadius: 8, overflow: "hidden" }}>
          <iframe
            src={videoUrl}
            title={name}
            style={{ position: "absolute", inset: 0, width: "100%", height: "100%", border: 0 }}
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
            allowFullScreen
          />
        </div>
      )}

      <div style={{ marginTop: 16 }}>
        <button className="submit" onClick={onClose} style={{ height: 44, minWidth: 180 }}>
          뒤로가기
        </button>
      </div>
    </div>
  );
}
