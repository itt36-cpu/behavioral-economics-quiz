export type CardTheme = {
  key: string;
  name: string;
  emoji: string;
  description: string;
};

export const cardThemes: CardTheme[] = [
  { key: "values", name: "大切にしたいこと", emoji: "💎", description: "ゆずれないもの、心地いいと感じるもの" },
  { key: "strengths", name: "自分のいいところ", emoji: "💪", description: "得意なこと、人からほめられること" },
  { key: "past", name: "これまでの自分", emoji: "📖", description: "がんばったこと、乗りこえたこと" },
  { key: "joy", name: "好き・ワクワク", emoji: "✨", description: "時間を忘れること、つい選んでしまうもの" },
  { key: "future", name: "これからの自分", emoji: "🚀", description: "やってみたいこと、なりたい姿" },
];

export type QuestionCard = {
  id: string;
  theme: string;
  question: string;
  /** 最初の答えをもう一段ほり下げる質問 */
  deeper: string;
};

export const questionCards: QuestionCard[] = [
  { id: "v1", theme: "values", question: "「これだけはゆずれない」と思うことは？", deeper: "それをゆずれないと思うようになった、きっかけは？" },
  { id: "v2", theme: "values", question: "一緒にいて心地いいのは、どんな人？", deeper: "その人たちに共通しているところは？" },
  { id: "v3", theme: "values", question: "最近「イヤだな」と感じたのは、どんなとき？", deeper: "その裏側にある、あなたが大切にしたいことは？" },
  { id: "v4", theme: "values", question: "お金と時間がたっぷりあったら、何に使う？", deeper: "それをすると、どんな気持ちになれそう？" },
  { id: "v5", theme: "values", question: "「こういう人でありたい」と思う姿は？", deeper: "今の自分で、すでにできている部分は？" },

  { id: "s1", theme: "strengths", question: "人から「ありがとう」と言われるのは、どんなとき？", deeper: "そのとき、あなたは何をしていた？" },
  { id: "s2", theme: "strengths", question: "がんばらなくても、わりとできてしまうことは？", deeper: "それは、どんな場面で役に立ちそう？" },
  { id: "s3", theme: "strengths", question: "友だちや家族から、よく頼まれることは？", deeper: "なぜあなたに頼むのだと思う？" },
  { id: "s4", theme: "strengths", question: "ほめられて、うれしかった言葉は？", deeper: "その言葉は、あなたのどんなところを見てくれていた？" },
  { id: "s5", theme: "strengths", question: "「これは人より気がつく」と思うことは？", deeper: "気づいたあと、あなたはいつもどう動く？" },

  { id: "p1", theme: "past", question: "これまでで一番がんばったことは？", deeper: "がんばり続けられた理由は？" },
  { id: "p2", theme: "past", question: "子どものころ、夢中になっていたことは？", deeper: "そのどこがおもしろかった？" },
  { id: "p3", theme: "past", question: "しんどかったけれど、乗りこえた経験は？", deeper: "そのとき、何が支えになった？" },
  { id: "p4", theme: "past", question: "「あの選択はよかった」と思うことは？", deeper: "そのとき、何を決め手にした？" },
  { id: "p5", theme: "past", question: "失敗から学んだことは？", deeper: "その学びを、今どう活かしている？" },

  { id: "j1", theme: "joy", question: "気づいたら時間がたっていた、というのはどんなとき？", deeper: "そのとき、何がたのしかった？" },
  { id: "j2", theme: "joy", question: "つい人に話したくなる、好きなものは？", deeper: "そのどこに、ひかれる？" },
  { id: "j3", theme: "joy", question: "休みの日、何をしていると元気になる？", deeper: "それは一人で？ だれかと一緒に？ どちらが好き？" },
  { id: "j4", theme: "joy", question: "本屋さんや動画で、つい手がのびるジャンルは？", deeper: "そこから、何を得たいと思っている？" },
  { id: "j5", theme: "joy", question: "「これをしている自分は好き」と思える瞬間は？", deeper: "その時間を、今より増やすには？" },

  { id: "f1", theme: "future", question: "1年後、どうなっていたらうれしい？", deeper: "そのために、今週できる小さな一歩は？" },
  { id: "f2", theme: "future", question: "いつかやってみたいことは？", deeper: "まだやっていない理由は？" },
  { id: "f3", theme: "future", question: "あこがれる人は？ その人のどこにひかれる？", deeper: "そのうち、自分にも少しあるものは？" },
  { id: "f4", theme: "future", question: "どんな人の役に立ちたい？", deeper: "その人に、あなたは何をしてあげられそう？" },
  { id: "f5", theme: "future", question: "今の自分に、ひとつ声をかけるなら？", deeper: "その言葉を選んだのは、なぜ？" },
];
