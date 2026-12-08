"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import ProgressBar from "../../../components/ProgressBar";
import { careerQuestions, calcScores, encodeScores } from "../../../data/career";

export default function CareerQuizPage() {
  const router = useRouter();
  const [currentIndex, setCurrentIndex] = useState(0);
  const [answers, setAnswers] = useState<(number | null)[]>(
    new Array(careerQuestions.length).fill(null)
  );

  const total = careerQuestions.length;
  const currentQuestion = careerQuestions[currentIndex];
  const currentAnswer = answers[currentIndex];
  const isLast = currentIndex === total - 1;

  const handleSelect = (optionIndex: number) => {
    const newAnswers = [...answers];
    newAnswers[currentIndex] = optionIndex;
    setAnswers(newAnswers);

    if (isLast) {
      router.push(`/career/result?s=${encodeScores(calcScores(newAnswers))}`);
    } else {
      setCurrentIndex(currentIndex + 1);
    }
  };

  return (
    <main className="container" style={{ flex: 1, display: "flex", alignItems: "center", justifyContent: "center", position: "relative" }}>
      {currentIndex > 0 && (
        <button
          onClick={() => setCurrentIndex(currentIndex - 1)}
          style={{
            position: "absolute",
            top: "10px",
            left: "20px",
            color: "var(--text-muted)",
            fontSize: "14px",
            fontWeight: "bold",
            padding: "8px",
          }}
        >
          ← 前の質問に戻る
        </button>
      )}

      <div className="card" style={{ width: "100%", marginTop: "30px" }}>
        <ProgressBar current={currentIndex + 1} total={total} />

        <h2 style={{ fontSize: "20px", fontWeight: "bold", marginBottom: "24px", lineHeight: "1.6" }}>
          {currentQuestion.question}
        </h2>

        <div style={{ display: "flex", flexDirection: "column" }}>
          {currentQuestion.options.map((option, index) => (
            <button
              key={`${currentIndex}-${index}`}
              className="option-btn"
              style={currentAnswer === index ? { borderColor: "var(--primary)" } : undefined}
              onClick={() => handleSelect(index)}
            >
              {option.text}
            </button>
          ))}
        </div>

        <p style={{ color: "var(--text-muted)", fontSize: "13px", textAlign: "center", marginTop: "8px" }}>
          正解はありません。直感で一番近いものを選んでください。
        </p>
      </div>
    </main>
  );
}
