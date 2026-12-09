import Link from "next/link";
import CareerTypeList from "../../components/CareerTypeList";

export default function CareerHome() {
  return (
    <main>
      <section className="cr-card cr-hero">
        <div className="cr-mascot" aria-hidden="true">🧭</div>
        <p className="cr-bubble">
          「自分のいいところって、なんだろう？」
          <br />
          2分でサクッと、いっしょに見つけよう。
        </p>

        <h1>
          自分を知ろう
          <br />
          <em>自分マーケティング診断</em>
        </h1>
        <p className="cr-lead">
          12問に直感で答えるだけ。あなたの性格タイプと強み、向いてる仕事がわかるよ。
        </p>

        <Link href="/career/quiz" className="cr-btn cr-btn-main">
          診断スタート（約2分）
        </Link>

        <div className="cr-meta">
          <span>全12問</span>
          <span>約2分</span>
          <span>登録なし</span>
        </div>
      </section>

      <section className="cr-card">
        <h2 className="cr-h2">💡 自分マーケティングって？</h2>
        <p>
          自分の「いいところ」を知って、それを周りの人に上手に伝えること。むずかしい知識はいりません。最初の一歩は「自分を知る」ことです。
        </p>
      </section>

      <section className="cr-card">
        <h2 className="cr-h2">🃏 質問カードで深掘り</h2>
        <p style={{ marginBottom: "14px" }}>
          カードを引いて質問に答えると、自分の言葉で「自分らしさ」がたまっていくよ。
        </p>
        <Link href="/career/cards" className="cr-btn cr-btn-sub">
          じぶん発見 質問カードへ
        </Link>
      </section>

      <CareerTypeList />
    </main>
  );
}
