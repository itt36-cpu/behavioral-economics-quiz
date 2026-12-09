import type { Metadata } from "next";
import Link from "next/link";
import { M_PLUS_Rounded_1c } from "next/font/google";
import "./career.css";

const rounded = M_PLUS_Rounded_1c({
  weight: ["400", "500", "700", "800"],
  subsets: ["latin"],
  preload: false,
});

export const metadata: Metadata = {
  title: "自分マーケティング診断｜自分を知ろう",
  description:
    "12問の質問に答えるだけで、あなたの性格タイプと強み、その伝え方がわかる自己理解のための診断アプリです。",
};

export default function CareerLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className={`cr ${rounded.className}`}>
      <div className="cr-wrap">
        <header className="cr-header">
          <Link href="/career">
            <span className="cr-logo" aria-hidden="true">🧭</span>
            <span className="cr-brand">
              じぶんナビの診断室
              <small>自分マーケティング診断</small>
            </span>
          </Link>
        </header>

        {children}

        <footer className="cr-footer">
          <p className="cr-note">
            この診断は、自分を知るためのきっかけ作りです。心理検査ではなく、結果は向き不向きを決めつけるものではありません。
          </p>
          <p className="cr-note" style={{ marginTop: "8px" }}>
            <Link href="/career">診断トップ</Link>　<Link href="/career/cards">質問カード</Link>　<Link href="/">行動経済学クイズ</Link>
          </p>
        </footer>
      </div>
    </div>
  );
}
