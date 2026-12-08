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
  question: string;
  options: { text: string; type: TypeKey }[];
};

// 各タイプが全12問中ちょうど8問に登場するように選択肢を配分している
export const careerQuestions: CareerQuestion[] = [
  {
    question: "チームで新しいプロジェクトが始まりました。あなたが自然と担う役割は？",
    options: [
      { text: "メンバーの間に入って話をつなぎ、場を盛り上げる", type: "communicator" },
      { text: "方向性を決めて、みんなを引っ張る", type: "leader" },
      { text: "困っている人に気づいてフォローする", type: "supporter" },
      { text: "スケジュールやタスクを整理して管理する", type: "organizer" },
    ],
  },
  {
    question: "予定のない休日。一番しっくりくる過ごし方は？",
    options: [
      { text: "気になったテーマをとことん調べる", type: "analyst" },
      { text: "絵・文章・動画など、何かを作る", type: "creator" },
      { text: "家族や友人の用事や相談に付き合う", type: "supporter" },
      { text: "部屋の片付けや来週の準備を済ませる", type: "organizer" },
    ],
  },
  {
    question: "言われて一番うれしい褒め言葉は？",
    options: [
      { text: "「分析が鋭いね」", type: "analyst" },
      { text: "「発想がおもしろいね」", type: "creator" },
      { text: "「話がわかりやすいね」", type: "communicator" },
      { text: "「頼りになるね、任せたい」", type: "leader" },
    ],
  },
  {
    question: "仕事や活動で、一番やりがいを感じる瞬間は？",
    options: [
      { text: "自分のアイデアが形になったとき", type: "creator" },
      { text: "高い目標を達成したとき", type: "leader" },
      { text: "「ありがとう」と言われたとき", type: "supporter" },
      { text: "ミスなく完璧にやり遂げたとき", type: "organizer" },
    ],
  },
  {
    question: "予想外のトラブルが発生！あなたが最初にとる行動は？",
    options: [
      { text: "原因をデータや事実から突き止める", type: "analyst" },
      { text: "関係者にすぐ連絡して状況を共有する", type: "communicator" },
      { text: "その場で決断して、対処を指示する", type: "leader" },
      { text: "手順やマニュアルを確認して確実に対応する", type: "organizer" },
    ],
  },
  {
    question: "友人からよく言われるのはどれ？",
    options: [
      { text: "冷静で物知り", type: "analyst" },
      { text: "個性的でセンスがある", type: "creator" },
      { text: "話しやすくて顔が広い", type: "communicator" },
      { text: "優しくて聞き上手", type: "supporter" },
    ],
  },
  {
    question: "文化祭やイベントの準備。やりたい係は？",
    options: [
      { text: "ポスターや装飾のデザイン", type: "creator" },
      { text: "司会や呼び込み", type: "communicator" },
      { text: "裏方でみんなのサポート", type: "supporter" },
      { text: "会計や備品の管理", type: "organizer" },
    ],
  },
  {
    question: "新しいことを学ぶとき、あなたのスタイルは？",
    options: [
      { text: "本や資料を読んで、仕組みから理解する", type: "analyst" },
      { text: "詳しい人に聞いたり、仲間と話しながら学ぶ", type: "communicator" },
      { text: "まずやってみて、失敗しながら覚える", type: "leader" },
      { text: "誰かに教えてあげられるように、丁寧に学ぶ", type: "supporter" },
    ],
  },
  {
    question: "理想の働き方に一番近いのは？",
    options: [
      { text: "専門性を深めて、その道のプロになる", type: "analyst" },
      { text: "自由な環境で、自分の作品や企画を生み出す", type: "creator" },
      { text: "裁量を持って、事業やチームを大きくする", type: "leader" },
      { text: "安定した環境で、着実に長く働く", type: "organizer" },
    ],
  },
  {
    question: "会議でのあなたは、どの役回りが多い？",
    options: [
      { text: "誰も思いつかないような案を出す", type: "creator" },
      { text: "全員の意見を引き出してまとめる", type: "communicator" },
      { text: "結論を出して、次のアクションを決める", type: "leader" },
      { text: "議事録を取り、決定事項を整理する", type: "organizer" },
    ],
  },
  {
    question: "大きな買い物をするとき、あなたの決め方は？",
    options: [
      { text: "スペックやレビューを徹底的に比較する", type: "analyst" },
      { text: "店員さんや友人におすすめを聞く", type: "communicator" },
      { text: "一緒に使う人や贈る相手が喜ぶかで決める", type: "supporter" },
      { text: "予算と必要なものを決めて、その通りに買う", type: "organizer" },
    ],
  },
  {
    question: "10年後、どんな自分になっていたい？",
    options: [
      { text: "誰にも負けない知識や技術を持っている", type: "analyst" },
      { text: "自分の名前で作品やサービスを世に出している", type: "creator" },
      { text: "大きな組織や事業を率いている", type: "leader" },
      { text: "多くの人に信頼され、感謝されている", type: "supporter" },
    ],
  },
];

/** 各タイプの最大スコア（登場する設問数） */
export const MAX_SCORE = 8;

/** 回答（各設問で選んだ選択肢のindex）からタイプ別スコアを集計する */
export function calcScores(answers: (number | null)[]): Record<TypeKey, number> {
  const scores = Object.fromEntries(TYPE_KEYS.map((k) => [k, 0])) as Record<TypeKey, number>;
  answers.forEach((ans, i) => {
    const option = ans === null ? undefined : careerQuestions[i]?.options[ans];
    if (option) scores[option.type] += 1;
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
  if (values.reduce((a, b) => a + b, 0) !== careerQuestions.length) return null;
  return Object.fromEntries(TYPE_KEYS.map((k, i) => [k, values[i]])) as Record<TypeKey, number>;
}

/** スコアの高い順にタイプを並べる（同点はTYPE_KEYS順） */
export function rankTypes(scores: Record<TypeKey, number>): TypeKey[] {
  return [...TYPE_KEYS].sort((a, b) => scores[b] - scores[a]);
}
