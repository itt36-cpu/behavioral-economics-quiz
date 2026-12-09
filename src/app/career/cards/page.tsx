"use client";

import { useState, useSyncExternalStore } from "react";
import { cardThemes, questionCards, type QuestionCard } from "../../../data/cards";
import {
  subscribe,
  getSnapshot,
  getServerSnapshot,
  saveEntry,
  removeEntry,
  clearEntries,
} from "../../../data/cardStore";

type Draw = { card: QuestionCard; flipped: boolean; answer: string; deeper: string };

export default function CardsPage() {
  const entries = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
  const [draw, setDraw] = useState<Draw | null>(null);
  const [copied, setCopied] = useState(false);

  const answeredIds = new Set(entries.map((e) => e.cardId));
  const themeOf = (key: string) => cardThemes.find((t) => t.key === key);

  /** テーマ（nullなら全部）から1枚引く。まだ答えていないカードを優先する */
  const drawCard = (themeKey: string | null, exceptId?: string) => {
    const pool = questionCards.filter((c) => (themeKey === null || c.theme === themeKey) && c.id !== exceptId);
    const fresh = pool.filter((c) => !answeredIds.has(c.id));
    const candidates = fresh.length > 0 ? fresh : pool;
    const card = candidates[Math.floor(Math.random() * candidates.length)];
    const saved = entries.find((e) => e.cardId === card.id);
    setDraw({ card, flipped: false, answer: saved?.answer ?? "", deeper: saved?.deeper ?? "" });
    window.scrollTo({ top: 0 });
  };

  const openCard = (cardId: string) => {
    const card = questionCards.find((c) => c.id === cardId);
    const saved = entries.find((e) => e.cardId === cardId);
    if (!card) return;
    setDraw({ card, flipped: true, answer: saved?.answer ?? "", deeper: saved?.deeper ?? "" });
    window.scrollTo({ top: 0 });
  };

  const save = () => {
    if (!draw) return;
    saveEntry({ cardId: draw.card.id, answer: draw.answer.trim(), deeper: draw.deeper.trim() });
    setDraw(null);
  };

  const noteText = () =>
    cardThemes
      .map((theme) => {
        const lines = questionCards
          .filter((c) => c.theme === theme.key && answeredIds.has(c.id))
          .map((c) => {
            const e = entries.find((x) => x.cardId === c.id)!;
            return `Q. ${c.question}\n${e.answer}` + (e.deeper ? `\n→ ${c.deeper}\n${e.deeper}` : "");
          });
        return lines.length > 0 ? `【${theme.name}】\n${lines.join("\n\n")}` : "";
      })
      .filter(Boolean)
      .join("\n\n");

  const copyNote = async () => {
    try {
      await navigator.clipboard.writeText(noteText());
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // クリップボードが使えない環境では何もしない
    }
  };

  const resetNote = () => {
    if (window.confirm("じぶんノートを全部消します。よろしいですか？")) clearEntries();
  };

  if (draw) {
    const theme = themeOf(draw.card.theme);
    return (
      <main>
        <section className="cr-card">
          <p className="cr-qnum">
            {theme?.emoji} {theme?.name}
          </p>

          {!draw.flipped ? (
            <button className="cr-qcard cr-qcard-back" onClick={() => setDraw({ ...draw, flipped: true })}>
              <span aria-hidden="true">🧭</span>
              タップしてめくる
            </button>
          ) : (
            <>
              <div className="cr-qcard">
                <h1 className="cr-qtext">{draw.card.question}</h1>
              </div>

              <label className="cr-label" htmlFor="answer">
                あなたの答え
              </label>
              <textarea
                id="answer"
                className="cr-textarea"
                rows={3}
                placeholder="思いついたことを、そのまま書いてみよう"
                value={draw.answer}
                onChange={(e) => setDraw({ ...draw, answer: e.target.value })}
              />

              {draw.answer.trim() !== "" && (
                <>
                  <p className="cr-bubble" style={{ margin: "18px 0 0" }}>
                    もう一歩ふかく：{draw.card.deeper}
                  </p>
                  <textarea
                    aria-label={draw.card.deeper}
                    className="cr-textarea"
                    style={{ marginTop: "10px" }}
                    rows={3}
                    placeholder="書けたらでOK"
                    value={draw.deeper}
                    onChange={(e) => setDraw({ ...draw, deeper: e.target.value })}
                  />
                </>
              )}

              <button
                className="cr-btn cr-btn-main"
                style={{ marginTop: "18px" }}
                disabled={draw.answer.trim() === ""}
                onClick={save}
              >
                じぶんノートに保存する
              </button>
              <button
                className="cr-btn cr-btn-sub"
                style={{ marginTop: "12px" }}
                onClick={() => drawCard(draw.card.theme, draw.card.id)}
              >
                別のカードを引く
              </button>
            </>
          )}

          <button className="cr-back" onClick={() => setDraw(null)}>
            ← カード選びに戻る
          </button>
        </section>
      </main>
    );
  }

  return (
    <main>
      <section className="cr-card cr-hero">
        <div className="cr-mascot" aria-hidden="true">🃏</div>
        <p className="cr-bubble">
          カードを1枚引いて、質問に答えるだけ。
          <br />
          書くほど「自分」が見えてくるよ。
        </p>
        <h1>
          じぶん発見
          <br />
          <em>質問カード</em>
        </h1>
        <p className="cr-lead">
          全{questionCards.length}枚。答えはこのスマホ・パソコンの中だけに保存されるよ。
        </p>
        <button className="cr-btn cr-btn-main" onClick={() => drawCard(null)}>
          おまかせで1枚引く
        </button>
        <div className="cr-meta">
          <span>全{questionCards.length}枚</span>
          <span>
            {entries.length}枚 回答ずみ
          </span>
          <span>登録なし</span>
        </div>
      </section>

      <section className="cr-card">
        <h2 className="cr-h2">テーマから引く</h2>
        {cardThemes.map((theme) => {
          const cards = questionCards.filter((c) => c.theme === theme.key);
          const done = cards.filter((c) => answeredIds.has(c.id)).length;
          return (
            <button key={theme.key} className="cr-item cr-theme" onClick={() => drawCard(theme.key)}>
              <span>
                {theme.emoji} {theme.name}
                <small>{theme.description}</small>
              </span>
              <span className="cr-count">
                {done}/{cards.length}
              </span>
            </button>
          );
        })}
      </section>

      <section className="cr-card">
        <h2 className="cr-h2">📒 じぶんノート</h2>
        {entries.length === 0 ? (
          <p className="cr-note">まだ何もないよ。カードを引いて答えると、ここにたまっていくよ。</p>
        ) : (
          <>
            {cardThemes.map((theme) => {
              const cards = questionCards.filter((c) => c.theme === theme.key && answeredIds.has(c.id));
              if (cards.length === 0) return null;
              return (
                <div key={theme.key}>
                  <p className="cr-label">
                    {theme.emoji} {theme.name}
                  </p>
                  {cards.map((card) => {
                    const entry = entries.find((e) => e.cardId === card.id)!;
                    return (
                      <div key={card.id} className="cr-item">
                        <small>Q. {card.question}</small>
                        <span className="cr-answer">{entry.answer}</span>
                        {entry.deeper && (
                          <>
                            <small style={{ marginTop: "8px" }}>→ {card.deeper}</small>
                            <span className="cr-answer">{entry.deeper}</span>
                          </>
                        )}
                        <span className="cr-row" style={{ marginTop: "8px" }}>
                          <button className="cr-link" onClick={() => openCard(card.id)}>
                            書き直す
                          </button>
                          <button className="cr-link" onClick={() => removeEntry(card.id)}>
                            消す
                          </button>
                        </span>
                      </div>
                    );
                  })}
                </div>
              );
            })}
            <button className="cr-btn cr-btn-sub" style={{ marginTop: "14px" }} onClick={copyNote}>
              {copied ? "コピーしたよ ✓" : "ノートをまとめてコピー"}
            </button>
            <button className="cr-back" onClick={resetNote}>
              ノートを全部消す
            </button>
          </>
        )}
      </section>
    </main>
  );
}
