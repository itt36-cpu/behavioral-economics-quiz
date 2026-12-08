export const TYPE_KEYS = [
  "analyst",
  "creator",
  "communicator",
  "leader",
  "supporter",
  "organizer",
] as const;

export type TypeKey = (typeof TYPE_KEYS)[number];

export type CareerType = {
  name: string;
  emoji: string;
  catchcopy: string;
  description: string;
  /** 性格の特徴 */
  personality: string[];
  strengths: string[];
  jobs: string[];
  /** jobsの先頭3つそれぞれについて、向いている理由 */
  jobReasons: string[];
  /** 自分の「売り」を一言で表したもの */
  sellingPoint: string;
  /** 自分の売り込み方のコツ */
  marketingTips: string[];
  /** 自己PRの例文 */
  prExample: string;
  /** 気をつけたいポイント */
  caution: string;
};

export const careerTypes: Record<TypeKey, CareerType> = {
  analyst: {
    name: "アナリスト型",
    emoji: "🔍",
    catchcopy: "事実とデータで答えを導く、冷静な探究者",
    description:
      "物事の仕組みや原因を深く考えるのが得意なタイプ。感覚ではなく根拠をもとに判断するので、周囲から「あの人に聞けば確かだ」と信頼されます。",
    personality: ["物事の「なぜ？」が気になる", "感情より事実で判断する", "一人でじっくり考える時間が好き"],
    strengths: ["論理的に考える力", "情報を集めて整理する力", "粘り強く調べ抜く探究心"],
    jobs: [
      "データアナリスト",
      "エンジニア・プログラマー",
      "研究・開発職",
      "コンサルタント",
      "マーケティングリサーチャー",
      "金融アナリスト",
    ],
    jobReasons: ["数字から答えを見つける力がそのまま活きる", "仕組みを考えて組み立てるのが楽しめる", "「なぜ？」をとことん追いかけられる"],
    sellingPoint: "「なんとなく」を「だからこうする」に変えられる人",
    marketingTips: [
      "やったことは数字で伝える（例：「作業時間を30%減らした」）",
      "「課題 → 分析 → 結論」の順で話すと強みが伝わる",
      "調べたことや考えたことをSNSやブログで発信すると、詳しさが伝わる",
    ],
    prExample:
      "私の強みは、課題の原因をデータから突き止める分析力です。感覚に頼らず事実を積み上げて、再現性のある改善策を提案できます。",
    caution:
      "考えすぎて動き出しが遅くなることも。「7割わかったら動く」と決めておくとバランスが取れます。",
  },
  creator: {
    name: "クリエイター型",
    emoji: "🎨",
    catchcopy: "ゼロから形を生み出す、アイデアの発信源",
    description:
      "自分の感性や発想を形にすることに喜びを感じるタイプ。人と違う視点を持っていて、新しい企画や表現を生み出す場面で力を発揮します。",
    personality: ["人と同じより、自分らしさを大事にする", "ひらめいたらすぐ試したくなる", "好きなことには時間を忘れて没頭する"],
    strengths: ["独自の発想力", "形にする表現力", "こだわり抜く美意識"],
    jobs: [
      "デザイナー",
      "ライター・編集者",
      "動画クリエイター",
      "商品企画・プランナー",
      "広告クリエイティブ",
      "ゲーム・Webクリエイター",
    ],
    jobReasons: ["頭の中のイメージを形にして届けられる", "自分の視点や言葉で伝えられる", "企画から仕上げまで、こだわりを詰めこめる"],
    sellingPoint: "「まだ世の中にないもの」を見える形にできる人",
    marketingTips: [
      "言葉で説明するより、作ったものを実際に見せる",
      "完成品だけでなく「なぜそう作ったか」という意図も添える",
      "SNSで制作過程を継続的に発信して、作風を覚えてもらう",
    ],
    prExample:
      "私の強みは、アイデアを実際の形にする力です。相手の想いを汲み取り、これまでにない切り口で表現することで、人の心に残るものを作ります。",
    caution:
      "こだわりが強く、締め切りや他人の意見とぶつかることも。「誰のために作るか」を最初に決めると迷いにくくなります。",
  },
  communicator: {
    name: "コミュニケーター型",
    emoji: "🗣️",
    catchcopy: "人と人をつなぎ、想いを届ける伝達者",
    description:
      "人と話すことでエネルギーが湧くタイプ。相手に合わせてわかりやすく伝えるのが上手で、初対面の人ともすぐに打ち解けられます。",
    personality: ["人と話すと元気になる", "初対面でもすぐ打ち解けられる", "場の雰囲気や相手の気持ちに敏感"],
    strengths: ["わかりやすく伝える力", "人間関係を築く力", "場の空気を読む力"],
    jobs: [
      "営業",
      "広報・PR",
      "人事・採用担当",
      "カスタマーサクセス",
      "講師・インストラクター",
      "イベントプランナー",
    ],
    jobReasons: ["人と会って話すほど力が出る", "魅力をわかりやすく伝える力が活きる", "人と人をつなぐ役まわりがぴったり"],
    sellingPoint: "難しいことをやさしく伝え、人を巻き込める人",
    marketingTips: [
      "面接や商談など「直接会う場」が最大の武器。会う機会を増やす",
      "「誰と誰をつないで何が生まれたか」という具体的なエピソードを用意する",
      "人からの紹介・推薦の声を集めておくと説得力が増す",
    ],
    prExample:
      "私の強みは、相手の立場に立って伝える力です。立場の違う人の間に入り、双方が納得できる形に話をまとめることができます。",
    caution:
      "話が広がりすぎて要点がぼやけることも。「結論から話す」を意識すると、伝える力がさらに光ります。",
  },
  leader: {
    name: "リーダー型",
    emoji: "🚀",
    catchcopy: "目標に向かって人を動かす、挑戦する推進者",
    description:
      "高い目標を掲げ、自分で決めて前に進むタイプ。責任ある立場や変化の多い環境でこそ燃え、周りを巻き込みながら成果を出します。",
    personality: ["自分で決めて動きたい", "高い目標があるほど燃える", "じっとしているより行動していたい"],
    strengths: ["決断力", "目標を達成する推進力", "失敗を恐れない行動力"],
    jobs: [
      "起業家・経営者",
      "事業開発",
      "プロジェクトマネージャー",
      "経営企画",
      "営業マネージャー",
      "プロデューサー",
    ],
    jobReasons: ["自分で決めて動ける環境で燃える", "新しいことに挑戦し続けられる", "チームをまとめてゴールまで引っぱれる"],
    sellingPoint: "決めて、動いて、最後までやり切る人",
    marketingTips: [
      "「自分で決めて、どんな結果を出したか」をセットで話す",
      "これまでやったことに加えて、これからやりたい夢も伝える",
      "小さくても自分発のプロジェクトを立ち上げ、実例を作る",
    ],
    prExample:
      "私の強みは、目標に向かって周囲を巻き込む推進力です。困難な状況でも自ら決断し、チームを率いて結果が出るまでやり抜きます。",
    caution:
      "スピードを優先して周囲を置いていきがち。メンバーの声を聞く時間を意識的に取ると、チームの力が何倍にもなります。",
  },
  supporter: {
    name: "サポーター型",
    emoji: "🤝",
    catchcopy: "人に寄り添い、支えることで輝く協力者",
    description:
      "誰かの役に立つことに一番のやりがいを感じるタイプ。相手の小さな変化や困りごとに気づける細やかさがあり、周囲に安心感を与えます。",
    personality: ["人の小さな変化によく気づく", "頼られるとうれしくなる", "争いごとより、みんなの調和を大切にする"],
    strengths: ["相手の気持ちを汲み取る共感力", "話を引き出す傾聴力", "人のために動ける献身性"],
    jobs: [
      "看護師・介護職",
      "カウンセラー",
      "教師・保育士",
      "カスタマーサポート",
      "秘書・アシスタント",
      "キャリアアドバイザー",
    ],
    jobReasons: ["目の前の人に寄り添う力がそのまま活きる", "じっくり話を聞く力が強みになる", "相手の成長を近くで支えられる"],
    sellingPoint: "「この人がいると安心」と思われる人",
    marketingTips: [
      "「誰の、どんな困りごとを、どう助けたか」をエピソードで語る",
      "もらった感謝の言葉や相手の変化をメモしておき、エピソードとして話す",
      "控えめになりがちなので、裏方での貢献もきちんと言葉にする",
    ],
    prExample:
      "私の強みは、相手の立場で考える共感力です。周囲の困りごとにいち早く気づき、先回りしてサポートすることで、チームが力を発揮できる環境を作ります。",
    caution:
      "人を優先しすぎて自分が疲れてしまうことも。「断ること」も相手のためになると覚えておきましょう。",
  },
  organizer: {
    name: "オーガナイザー型",
    emoji: "📋",
    catchcopy: "正確さと継続力で土台を支える、堅実な管理者",
    description:
      "決められたことを正確に、着実にやり遂げるタイプ。計画を立てて整理するのが得意で、組織に欠かせない「任せて安心」な存在です。",
    personality: ["計画を立ててから動くと安心する", "約束やルールをきちんと守る", "コツコツ続けることが苦にならない"],
    strengths: ["ミスのない正確さ", "計画的に進める管理力", "コツコツ続ける継続力"],
    jobs: [
      "経理・財務",
      "総務・事務",
      "公務員",
      "品質管理",
      "法務",
      "インフラ・運用エンジニア",
    ],
    jobReasons: ["正確さとコツコツが一番の武器になる", "みんなが働きやすいよう整える役が合う", "決まったことを着実に進める力が活きる"],
    sellingPoint: "任された仕事を、期限通りに確実に仕上げる人",
    marketingTips: [
      "「無遅刻・ミスゼロ・○年継続」など、積み重ねた事実が最強のアピール",
      "資格や検定で、スキルを客観的に証明する",
      "やり方を整理して、作業をラクにした経験を話す",
    ],
    prExample:
      "私の強みは、物事を正確にやり遂げる責任感です。計画を立てて着実に進め、誰が見てもわかるよう整理することで、組織の安定した運営に貢献します。",
    caution:
      "急な変更や前例のないことが苦手になりがち。「まず小さく試す」習慣をつけると、対応の幅が広がります。",
  },
};

export type CareerQuestion = {
  text: string;
  type: TypeKey;
};

// 各タイプ2問ずつ。同じタイプが続かないように並べている
export const careerQuestions: CareerQuestion[] = [
  { text: "「なんでそうなるの？」が気になって、つい調べちゃう", type: "analyst" },
  { text: "人と同じより、自分なりのやり方を試したくなる", type: "creator" },
  { text: "初対面の人とも、わりとすぐ話せるほうだ", type: "communicator" },
  { text: "みんなが迷っていると「じゃあこうしよう」と言いたくなる", type: "leader" },
  { text: "困っていそうな人がいると、つい声をかけてしまう", type: "supporter" },
  { text: "予定や持ち物は、前もって準備しておきたい", type: "organizer" },
  { text: "何かを決めるときは、まず情報を集めて比べたい", type: "analyst" },
  { text: "絵・文章・動画…何かを作っていると時間を忘れる", type: "creator" },
  { text: "説明して「わかりやすい！」と言われるとうれしい", type: "communicator" },
  { text: "目標は、高ければ高いほど燃える", type: "leader" },
  { text: "ほめられるより「ありがとう」と言われるほうがうれしい", type: "supporter" },
  { text: "コツコツ続けるのは、わりと得意なほうだ", type: "organizer" },
];

/** 5段階の回答。配列のindex（0〜4）がそのまま点数になる */
export const SCALE = [
  { emoji: "🙅", label: "ちがう" },
  { emoji: "🤔", label: "あまり" },
  { emoji: "😐", label: "どちらとも" },
  { emoji: "🙂", label: "ややそう" },
  { emoji: "🙌", label: "そう！" },
];

/** 各タイプの最大スコア（2問 × 4点） */
export const MAX_SCORE = 8;

/** 回答（各設問で選んだ0〜4の点数）からタイプ別スコアを集計する */
export function calcScores(answers: (number | null)[]): Record<TypeKey, number> {
  const scores = Object.fromEntries(TYPE_KEYS.map((k) => [k, 0])) as Record<TypeKey, number>;
  answers.forEach((ans, i) => {
    const question = careerQuestions[i];
    if (question && ans !== null) scores[question.type] += ans;
  });
  return scores;
}

/** スコアをURLクエリ用の文字列にする（TYPE_KEYS順の数字6桁） */
export function encodeScores(scores: Record<TypeKey, number>): string {
  return TYPE_KEYS.map((k) => scores[k]).join("");
}

/** URLクエリ文字列からスコアを復元する。不正な値ならnull */
export function decodeScores(param: string | null): Record<TypeKey, number> | null {
  if (!param || !new RegExp(`^[0-${MAX_SCORE}]{${TYPE_KEYS.length}}$`).test(param)) return null;
  const values = param.split("").map(Number);
  return Object.fromEntries(TYPE_KEYS.map((k, i) => [k, values[i]])) as Record<TypeKey, number>;
}

/** スコアの高い順にタイプを並べる（同点はTYPE_KEYS順） */
export function rankTypes(scores: Record<TypeKey, number>): TypeKey[] {
  return [...TYPE_KEYS].sort((a, b) => scores[b] - scores[a]);
}
