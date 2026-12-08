import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "自分マーケティング診断｜あなたに向いている職業は？",
  description:
    "12問の質問に答えるだけで、あなたの強みのタイプと向いている職業、自分の売り込み方がわかる診断アプリです。",
};

export default function CareerLayout({ children }: { children: React.ReactNode }) {
  return children;
}
