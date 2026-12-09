"use client";

import { useSearchParams } from "next/navigation";
import Link from "next/link";
import { Suspense } from "react";
import CareerTypeList from "../../../components/CareerTypeList";
import { careerTypes, decodeScores, rankTypes, MAX_SCORE } from "../../../data/career";

const MEDALS = ["🥇", "🥈", "🥉"];

function ResultContent() {
  const searchParams = useSearchParams();
  const scores = decodeScores(searchParams.get("s"));

  if (!scores) {
    return (
      <section className="cr-card" style={{ textAlign: "center" }}>
        <h1 className="cr-qtext">診断結果が見つかりません</h1>
        <p className="cr-lead">もう一度、診断をためしてみてね。</p>
        <Link href="/career/quiz" className="cr-btn cr-btn-main">
          診断スタート
        </Link>
      </section>
    );
  }

  const ranking = rankTypes(scores);
  const main = careerTypes[ranking[0]];
  const sub = careerTypes[ranking[1]];
  const hasSub = scores[ranking[1]] > 0;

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
    <>
      <section className="cr-card cr-result-top">
        <p className="cr-note">あなたの性格タイプは…</p>
        <h1 className="cr-type-name">{main.name}</h1>
        {hasSub && <p className="cr-sub-type">× ちょっと {sub.name}</p>}
        <p style={{ fontWeight: 800 }}>{main.catchcopy}</p>
        <div className="cr-mascot" style={{ marginTop: "14px" }} aria-hidden="true">
          {main.emoji}
        </div>
      </section>

      <section className="cr-card">
        <p style={{ fontWeight: 700, marginBottom: "14px" }}>{main.description}</p>
        <h2 className="cr-h2">🪞 こんなところ、ない？</h2>
        {main.personality.map((p) => (
          <div key={p} className="cr-item">
            💬 {p}
          </div>
        ))}
      </section>

      <section className="cr-card">
        <h2 className="cr-h2">💪 あなたの強み</h2>
        {main.strengths.map((s) => (
          <div key={s} className="cr-item">
            ✅ {s}
          </div>
        ))}
      </section>

      <section className="cr-card">
        <h2 className="cr-h2">📣 自分の伝え方</h2>
        <p className="cr-note">強みは、伝えてはじめて相手に届くよ。これが「自分マーケティング」。</p>
        <p className="cr-label">あなたを一言で表すと</p>
        <p style={{ fontWeight: 800, fontSize: "18px", lineHeight: 1.5 }}>{main.sellingPoint}</p>
        <p className="cr-label">強みを伝えるコツ</p>
        {main.marketingTips.map((tip) => (
          <div key={tip} className="cr-item">
            {tip}
          </div>
        ))}
        <p className="cr-label">自己紹介の例文</p>
        <p className="cr-bubble" style={{ margin: "6px 0 0" }}>「{main.prExample}」</p>
        <p className="cr-label">気をつけたいポイント</p>
        <p>{main.caution}</p>
      </section>

      <section className="cr-card">
        <h2 className="cr-h2">💼 向いてる仕事 TOP3</h2>
        {main.jobs.slice(0, 3).map((job, i) => (
          <div key={job} className="cr-item cr-job">
            <span aria-hidden="true">{MEDALS[i]}</span>
            <div>
              {job}
              <small>{main.jobReasons[i]}</small>
            </div>
          </div>
        ))}
        <p className="cr-note">ほかにも：{main.jobs.slice(3).join("、")}</p>
        {hasSub && (
          <p className="cr-note">
            「{sub.name}」の要素もあるから、{sub.jobs.slice(0, 2).join("・")}も候補になるよ。
          </p>
        )}
      </section>

      <section className="cr-card">
        <h2 className="cr-h2">📊 タイプ別スコア</h2>
        {ranking.map((key) => (
          <div key={key} style={{ marginBottom: "12px" }}>
            <div style={{ display: "flex", justifyContent: "space-between", fontSize: "14px", fontWeight: 700 }}>
              <span>
                {careerTypes[key].emoji} {careerTypes[key].name}
              </span>
              <span style={{ color: "var(--cr-pink-d)" }}>{Math.round((scores[key] / MAX_SCORE) * 100)}%</span>
            </div>
            <div className="cr-bar">
              <span style={{ width: `${(scores[key] / MAX_SCORE) * 100}%` }} />
            </div>
          </div>
        ))}
      </section>

      <section className="cr-card">
        <h2 className="cr-h2">結果をシェアする</h2>
        <div className="cr-row">
          <button onClick={() => share("x")} className="cr-btn cr-btn-x">
            Xでシェア
          </button>
          <button onClick={() => share("line")} className="cr-btn cr-btn-line">
            LINEでシェア
          </button>
        </div>
        <Link href="/career/quiz" className="cr-btn cr-btn-sub" style={{ marginTop: "14px" }}>
          もう一度診断する
        </Link>
      </section>

      <section className="cr-card">
        <h2 className="cr-h2">🃏 もっと自分を知るなら</h2>
        <p style={{ marginBottom: "14px" }}>
          タイプがわかったら、次は質問カードで「自分の言葉」を集めてみよう。
        </p>
        <Link href="/career/cards" className="cr-btn cr-btn-main">
          質問カードを引く
        </Link>
      </section>

      <CareerTypeList />
    </>
  );
}

export default function CareerResultPage() {
  return (
    <main>
      <Suspense fallback={<p style={{ textAlign: "center" }}>よみこみ中…</p>}>
        <ResultContent />
      </Suspense>
    </main>
  );
}
