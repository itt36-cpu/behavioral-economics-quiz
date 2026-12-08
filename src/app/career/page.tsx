import Link from "next/link";

export default function CareerHome() {
  return (
    <main className="container" style={{ flex: 1, display: "flex", alignItems: "center", justifyContent: "center" }}>
      <div className="card" style={{ width: "100%", textAlign: "center", padding: "48px 32px" }}>
        <div style={{ fontSize: "48px", marginBottom: "16px" }}>🧭</div>

        <h1 className="title">
          あなたの「売り」を見つけよう<br />
          <span style={{ color: "var(--primary)" }}>自分マーケティング診断</span>
        </h1>

        <p className="subtitle">
          12問の質問に直感で答えるだけ。あなたの強みのタイプと向いている職業、そして自分を上手に売り込むコツがわかります。（所要時間：約2分）
        </p>

        <Link href="/career/quiz">
          <button className="btn-primary" style={{ padding: "18px 0", fontSize: "1.2rem", maxWidth: "300px", margin: "0 auto", display: "block" }}>
            診断を始める
          </button>
        </Link>

        <p style={{ marginTop: "24px", fontSize: "14px" }}>
          <Link href="/" style={{ color: "var(--text-muted)", textDecoration: "underline" }}>
            行動経済学クイズはこちら
          </Link>
        </p>
      </div>
    </main>
  );
}
