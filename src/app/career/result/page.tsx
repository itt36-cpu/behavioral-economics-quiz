"use client";

import { useSearchParams } from "next/navigation";
import Link from "next/link";
import { Suspense } from "react";
import { careerTypes, decodeScores, rankTypes, MAX_SCORE } from "../../../data/career";

const sectionStyle = {
  padding: "20px",
  backgroundColor: "rgba(255,255,255,0.05)",
  borderRadius: "12px",
  marginBottom: "20px",
  textAlign: "left" as const,
};

const headingStyle = {
  fontSize: "17px",
  fontWeight: "bold" as const,
  marginBottom: "12px",
};

const listStyle = {
  paddingLeft: "20px",
  lineHeight: "1.8",
};

function ResultContent() {
  const searchParams = useSearchParams();
  const scores = decodeScores(searchParams.get("s"));

  if (!scores) {
    return (
      <div className="card" style={{ width: "100%", textAlign: "center" }}>
        <h1 className="title">診断結果が見つかりません</h1>
        <p className="subtitle">もう一度診断をお試しください。</p>
        <Link href="/career/quiz">
          <button className="btn-primary">診断を始める</button>
        </Link>
      </div>
    );
  }

  const ranking = rankTypes(scores);
  const main = careerTypes[ranking[0]];
  const sub = careerTypes[ranking[1]];

  const share = (service: "x" | "line") => {
    const text = encodeURIComponent(
      `自分マーケティング診断の結果は「${main.name}」でした！${main.catchcopy}。あなたも自分のタイプを診断してみませんか？`
    );
    const url = encodeURIComponent(`${window.location.origin}/career`);
    const shareUrl =
      service === "x"
        ? `https://twitter.com/intent/tweet?text=${text}&url=${url}`
        : `https://social-plugins.line.me/lineit/share?url=${url}&text=${text}`;
    window.open(shareUrl, "_blank", "noopener,noreferrer");
  };

  return (
    <div className="card" style={{ width: "100%", textAlign: "center" }}>
      <p style={{ color: "var(--text-muted)", marginBottom: "8px" }}>あなたのタイプは…</p>
      <div style={{ fontSize: "64px", lineHeight: 1.2 }}>{main.emoji}</div>
      <h1 className="title" style={{ color: "var(--primary)", marginBottom: "8px" }}>
        {main.name}
      </h1>
      <p style={{ fontWeight: "bold", marginBottom: "16px", lineHeight: "1.5" }}>{main.catchcopy}</p>
      <p style={{ lineHeight: "1.7", marginBottom: "28px", textAlign: "left" }}>{main.description}</p>

      <div style={sectionStyle}>
        <h2 style={headingStyle}>🪞 あなたの性格</h2>
        <ul style={listStyle}>
          {main.personality.map((p) => (
            <li key={p}>{p}</li>
          ))}
        </ul>
      </div>

      <div style={sectionStyle}>
        <h2 style={headingStyle}>💪 あなたの強み</h2>
        <ul style={listStyle}>
          {main.strengths.map((s) => (
            <li key={s}>{s}</li>
          ))}
        </ul>
      </div>

      <div style={{ ...sectionStyle, borderLeft: "4px solid var(--primary)" }}>
        <h2 style={headingStyle}>📣 自分の伝え方（自分マーケティング）</h2>
        <p style={{ color: "var(--text-muted)", fontSize: "13px", marginBottom: "4px" }}>あなたを一言で表すと</p>
        <p style={{ fontWeight: "bold", fontSize: "17px", marginBottom: "16px", lineHeight: "1.5", color: "var(--success)" }}>
          {main.sellingPoint}
        </p>
        <p style={{ color: "var(--text-muted)", fontSize: "13px", marginBottom: "4px" }}>強みを伝えるコツ</p>
        <ul style={{ ...listStyle, marginBottom: "16px" }}>
          {main.marketingTips.map((tip) => (
            <li key={tip}>{tip}</li>
          ))}
        </ul>
        <p style={{ color: "var(--text-muted)", fontSize: "13px", marginBottom: "4px" }}>自己紹介の例文</p>
        <p style={{ lineHeight: "1.7", marginBottom: "16px", fontStyle: "italic" }}>「{main.prExample}」</p>
        <p style={{ color: "var(--text-muted)", fontSize: "13px", marginBottom: "4px" }}>気をつけたいポイント</p>
        <p style={{ lineHeight: "1.7" }}>{main.caution}</p>
      </div>

      <div style={sectionStyle}>
        <h2 style={headingStyle}>💼 向いている仕事</h2>
        <div style={{ display: "flex", flexWrap: "wrap", gap: "8px" }}>
          {main.jobs.map((job) => (
            <span key={job} className="badge" style={{ marginBottom: 0 }}>
              {job}
            </span>
          ))}
        </div>
      </div>

      <div style={sectionStyle}>
        <h2 style={headingStyle}>📊 タイプ別スコア</h2>
        {ranking.map((key) => (
          <div key={key} style={{ marginBottom: "12px" }}>
            <div style={{ display: "flex", justifyContent: "space-between", fontSize: "14px" }}>
              <span>
                {careerTypes[key].emoji} {careerTypes[key].name}
              </span>
              <span style={{ color: "var(--text-muted)" }}>{scores[key]} 点</span>
            </div>
            <div className="progress-bar-bg" style={{ marginTop: "6px" }}>
              <div className="progress-bar-fill" style={{ width: `${(scores[key] / MAX_SCORE) * 100}%` }} />
            </div>
          </div>
        ))}
      </div>

      {scores[ranking[1]] > 0 && (
        <div style={sectionStyle}>
          <h2 style={headingStyle}>
            ✨ サブタイプ：{sub.emoji} {sub.name}
          </h2>
          <p style={{ lineHeight: "1.7", marginBottom: "12px" }}>
            あなたには「{sub.name}」の要素もあります。{sub.strengths[0]}を掛け合わせると、あなただけの強みになります。
          </p>
          <p style={{ color: "var(--text-muted)", fontSize: "14px", lineHeight: "1.6" }}>
            こんな仕事も候補に：{sub.jobs.slice(0, 3).join("、")}
          </p>
        </div>
      )}

      <div className="share-btn-group">
        <button onClick={() => share("x")} className="share-btn share-x">
          Xでシェア
        </button>
        <button onClick={() => share("line")} className="share-btn share-line">
          LINEでシェア
        </button>
      </div>

      <p style={{ color: "var(--text-muted)", fontSize: "12px", marginTop: "24px", lineHeight: "1.6" }}>
        ※この診断は自己理解のきっかけを提供する簡易的なものです。結果は適性を保証するものではありません。
      </p>

      <div style={{ marginTop: "24px", borderTop: "1px solid var(--border)", paddingTop: "24px" }}>
        <Link href="/career">
          <button className="btn-primary" style={{ backgroundColor: "var(--card-hover)", color: "var(--foreground)" }}>
            もう一度診断する
          </button>
        </Link>
      </div>
    </div>
  );
}

export default function CareerResultPage() {
  return (
    <main className="container" style={{ flex: 1, display: "flex", alignItems: "center", justifyContent: "center" }}>
      <Suspense fallback={<div style={{ textAlign: "center" }}>Loading...</div>}>
        <ResultContent />
      </Suspense>
    </main>
  );
}
