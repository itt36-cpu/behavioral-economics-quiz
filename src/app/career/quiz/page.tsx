"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { careerQuestions, calcScores, encodeScores, SCALE } from "../../../data/career";

const ANALYZING_MS = 1800;

export default function CareerQuizPage() {
  const router = useRouter();
  const [currentIndex, setCurrentIndex] = useState(0);
  const [answers, setAnswers] = useState<(number | null)[]>(
    new Array(careerQuestions.length).fill(null)
  );
  const [analyzing, setAnalyzing] = useState(false);

  const total = careerQuestions.length;
  const isLast = currentIndex === total - 1;

  const handleSelect = (value: number) => {
    const newAnswers = [...answers];
    newAnswers[currentIndex] = value;
    setAnswers(newAnswers);

    if (isLast) {
      setAnalyzing(true);
      setTimeout(() => {
        router.push(`/career/result?s=${encodeScores(calcScores(newAnswers))}`);
      }, ANALYZING_MS);
    } else {
      setCurrentIndex(currentIndex + 1);
    }
  };

  if (analyzing) {
    return (
      <main>
        <section className="cr-card cr-analyzing" role="status">
          <div className="cr-mascot" aria-hidden="true">🧭</div>
          <h2>じぶんナビが分析中…</h2>
          <p className="cr-note">「ふむふむ、なるほどね」</p>
          <span className="cr-dots" aria-hidden="true">●●●</span>
        </section>
      </main>
    );
  }

  return (
    <main>
      <section className="cr-card">
        <div className="cr-progress">
          <span style={{ width: `${((currentIndex + 1) / total) * 100}%` }} />
        </div>

        <div className="cr-qhead">
          <div className="cr-mascot sm" aria-hidden="true">🧭</div>
          <div>
            <p className="cr-qnum">
              ● {currentIndex + 1} / {total}
            </p>
            <h2 className="cr-qtext">{careerQuestions[currentIndex].text}</h2>
          </div>
        </div>

        <div className="cr-opts">
          {SCALE.map((option, value) => (
            <button
              key={`${currentIndex}-${value}`}
              className={`cr-opt${answers[currentIndex] === value ? " picked" : ""}`}
              onClick={() => handleSelect(value)}
            >
              <span aria-hidden="true">{option.emoji}</span>
              <small>{option.label}</small>
            </button>
          ))}
        </div>

        {currentIndex > 0 && (
          <button className="cr-back" onClick={() => setCurrentIndex(currentIndex - 1)}>
            ← ひとつ前に戻る
          </button>
        )}
      </section>

      <p className="cr-note" style={{ textAlign: "center", marginBottom: "18px" }}>
        正解はないよ。深く考えず、直感でえらんでね。
      </p>
    </main>
  );
}
