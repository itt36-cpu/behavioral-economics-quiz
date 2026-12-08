import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "自分マーケティング診断｜自分を知ろう",
  description:
    "12問の質問に答えるだけで、あなたの性格タイプと強み、その伝え方がわかる自己理解のための診断アプリです。",
};

export default function CareerLayout({ children }: { children: React.ReactNode }) {
  return children;
}
