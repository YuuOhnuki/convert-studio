export type Work = {
  slug: "axis" | "lumina";
  name: string;
  category: string;
  lead: string;
  concept: string;
  palette: { name: string; hex: string }[];
  type: string;
  decisions: { title: string; body: string }[];
  demoHref: string;
  thumb: string;
  thumbMobile: string;
};

export const SAMPLE_LABEL = "架空店舗の制作サンプル（自主制作・コンセプトデザイン）";

export const works: Work[] = [
  {
    slug: "axis",
    name: "AXIS PERSONAL GYM",
    category: "高級パーソナルジム",
    lead: "本格的なトレーニングを求める人に、迷わず体験予約まで進んでもらうためのサイト。",
    concept:
      "黒とゴールドを基調に、モノクロの写真と太い欧文タイポグラフィーで、鍛えることへの真剣さを表現しました。料金と体験の流れを早い段階で示し、価格に見合う価値を判断してもらう構成です。",
    palette: [
      { name: "Black", hex: "#0A0A0A" },
      { name: "Graphite", hex: "#1C1C1C" },
      { name: "Gold", hex: "#C8A15A" },
      { name: "Bone", hex: "#EDE8DF" },
    ],
    type: "Oswald（欧文見出し）／ Zen Kaku Gothic New（和文）",
    decisions: [
      {
        title: "写真を主役にした大胆な構図",
        body: "画面いっぱいのモノクロ写真に、縦に積んだ見出しを重ねて第一印象を決めています。",
      },
      {
        title: "料金を隠さない",
        body: "高価格帯だからこそ、コース料金と含まれる内容を一覧で明示し、問い合わせ前の不安を減らします。",
      },
      {
        title: "予約ボタンを常に手の届く位置に",
        body: "スマートフォンでは画面下部に体験予約ボタンを固定し、読み終えた瞬間に行動できるようにしています。",
      },
    ],
    demoHref: "/demo/axis/",
    thumb: "/images/works/axis.webp",
    thumbMobile: "/images/works/axis-mobile.webp",
  },
  {
    slug: "lumina",
    name: "LUMINA FITNESS",
    category: "女性向けフィットネススタジオ",
    lead: "運動が久しぶりの人でも、安心して最初の一回を予約できるサイト。",
    concept:
      "白とベージュを基調に、細身のセリフ体と柔らかな余白で、清潔で落ち着いたスタジオの空気をつくりました。初めての方の疑問に順番に答え、最後に体験予約へ自然につながる流れにしています。",
    palette: [
      { name: "Linen", hex: "#FAF7F2" },
      { name: "Sand", hex: "#E9DFD1" },
      { name: "Clay", hex: "#8A6A52" },
      { name: "Ink", hex: "#3B332D" },
    ],
    type: "Cormorant Garamond（欧文見出し）／ Zen Kaku Gothic New（和文）",
    decisions: [
      {
        title: "初心者の不安から逆算した構成",
        body: "「ついていけるか」「何を持っていけばいいか」に先回りして答え、予約のハードルを下げています。",
      },
      {
        title: "3ステップで終わる予約導線",
        body: "クラスを選ぶ、日時を選ぶ、予約する。手順を先に見せることで、予約の手間を小さく感じてもらいます。",
      },
      {
        title: "やわらかく、でも読みやすく",
        body: "セリフ体は見出しだけに使い、本文はゴシック体で可読性を確保しています。",
      },
    ],
    demoHref: "/demo/lumina/",
    thumb: "/images/works/lumina.webp",
    thumbMobile: "/images/works/lumina-mobile.webp",
  },
];

export const getWork = (slug: Work["slug"]) => works.find((w) => w.slug === slug)!;
