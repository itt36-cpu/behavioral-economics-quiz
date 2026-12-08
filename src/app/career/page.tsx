import Link from "next/link";

export default function CareerHome() {
  return (
    <main className="container" style={{ flex: 1, display: "flex", alignItems: "center", justifyContent: "center" }}>
      <div className="card" style={{ width: "100%", textAlign: "center", padding: "48px 32px" }}>
        <div style={{ fontSize: "48px", marginBottom: "16px" }}>🧭</div>

        <h1 className="title">
          自分を知ろう<br />
          <span style={{ color: "var(--primary)" }}>自分マーケティング診断</span>
        </h1>

        <p className="subtitle">
          12問の質問に直感で答えるだけ。あなたの性格タイプと強み、向いている仕事がわかります。（所要時間：約2分）
        </p>

        <div style={{ padding: "16px 20px", backgroundColor: "rgba(255,255,255,0.05)", borderRadius: "12px", marginBottom: "32px", textAlign: "left" }}>
          <p style={{ fontWeight: "bold", marginBottom: "8px" }}>💡 自分マーケティングとは？</p>
          <p style={{ color: "var(--text-muted)", fontSize: "14px", lineHeight: "1.7" }}>
            自分の「いいところ」を知って、それを周りの人に上手に伝えること。難しい知識はいりません。最初の一歩は「自分を知る」ことです。
          </p>
        </div>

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
