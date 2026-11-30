// ─────────────────────────────────────────────────────────────
// 商品カタログのデータ
//
// 商品を追加・変更するときは、このファイルだけを書き換えれば OK。
//
// status（ステータス）の種類
//   "onsale"   … 通販サイトで販売中
//   "preorder" … 予約受付中（preorderUntil を過ぎると自動で「予約受付終了」表示に変わる）
//   "limited"  … 店舗・会場限定（where に販売場所を書く）
//   "dm"       … Instagram の DM で受付（link に DM のリンクを書く）
//   "soon"     … 近日発売
//   "soldout"  … 販売終了
//
// price が null のときは「PRICE TBA」と表示される。
// ─────────────────────────────────────────────────────────────

export type CatalogStatus = "onsale" | "preorder" | "limited" | "dm" | "soon" | "soldout";

export type CatalogItem = {
  id: string;
  name: string;
  /** コラボ表記（例: "NewTique × #FR2"）。オリジナル商品は省略 */
  collab?: string;
  category: string;
  price: number | null;
  colors?: string[];
  status: CatalogStatus;
  /** 予約受付の締切（日本時間）。status が "preorder" のときに使う */
  preorderUntil?: string;
  /** 販売場所（店舗・会場など） */
  where: string;
  /** 補足（お届け時期、数量限定など） */
  note?: string;
  image: string;
  /** 背面の画像（あると FRONT / BACK を切り替えられる） */
  back?: string;
  /** デザインの由来・解釈メモ */
  story?: string;
  /** 写真（人物・背景あり）は "cover"、商品だけの画像は "contain" */
  fit?: "cover" | "contain";
  /** 購入・予約ページや告知投稿のリンク */
  link?: { label: string; url: string };
};

const SHOP = "https://shop.newtique.jp/products";
const BAR_OMATSURI = "Bar OMATSURI";
const INSTAGRAM_DM = "https://ig.me/m/newtique0701";
const MIW_PREORDER_UNTIL = "2026-11-30T23:59:59+09:00";

export const catalog: CatalogItem[] = [
  // ── MADE IN WORLD&CO コラボ（予約販売） ──
  {
    id: "miw-tee",
    name: "メイドインワールド Tシャツ",
    collab: "NewTique × MADE IN WORLD&CO",
    category: "T-SHIRT",
    price: 9900,
    colors: ["ブラック", "ホワイト", "サックス"],
    status: "preorder",
    preorderUntil: MIW_PREORDER_UNTIL,
    where: "公式オンラインストア",
    note: "受注生産 / お届け 2027年1月中旬頃",
    image: "/catalog/miw-tee-white.jpg",
    fit: "cover",
    link: { label: "予約する", url: `${SHOP}/made-in-world-newtique-tshirt` },
  },
  {
    id: "miw-sweat",
    name: "メイドインワールド スウェット",
    collab: "NewTique × MADE IN WORLD&CO",
    category: "SWEAT",
    price: 19800,
    colors: ["ブラック", "クリーム"],
    status: "preorder",
    preorderUntil: MIW_PREORDER_UNTIL,
    where: "公式オンラインストア",
    note: "受注生産 / お届け 2027年1月中旬頃",
    image: "/catalog/miw-sweat-cream.jpg",
    fit: "cover",
    link: { label: "予約する", url: `${SHOP}/made-in-world-newtique-sweat` },
  },
  {
    id: "miw-cap",
    name: "NewTique ロゴ キャップ",
    collab: "NewTique × MADE IN WORLD&CO",
    category: "CAP",
    price: 8800,
    colors: ["ブラック"],
    status: "preorder",
    preorderUntil: MIW_PREORDER_UNTIL,
    where: "公式オンラインストア",
    note: "受注生産 / お届け 2027年1月中旬頃",
    image: "/catalog/miw-cap.jpg",
    fit: "cover",
    link: { label: "予約する", url: `${SHOP}/made-in-world-newtique-cap` },
  },

  // ── #FR2 コラボ ──
  {
    id: "fr2-bunny",
    name: "Bunny Girl Tシャツ",
    collab: "NewTique × #FR2",
    category: "T-SHIRT",
    price: 9900,
    colors: ["ホワイト", "ブラック"],
    status: "onsale",
    where: "公式オンラインストア",
    note: "数量限定 / FR2コラボ3種のうち、通販で買えるのはこの1種のみ",
    image: "/catalog/fr2-bunny-tee.jpg",
    fit: "contain",
    link: { label: "通販サイトで購入", url: `${SHOP}/fr2-newtique-bunny-girl-tshirt` },
  },
  {
    // TODO 確認: 価格
    id: "fr2-okinawa",
    name: "Bunny Girl Tシャツ OKINAWA LIMITED ver.",
    collab: "NewTique × #FR2月桃",
    category: "T-SHIRT",
    price: null,
    status: "limited",
    where: "#FR2月桃（沖縄県那覇市牧志2-3-1）",
    note: "沖縄限定・FR2月桃の店頭販売のみ",
    image: "/catalog/fr2-teal-design.jpg",
    fit: "contain",
    link: { label: "告知投稿を見る", url: "https://www.instagram.com/newtique0701/p/DeZIMJoiOCD/" },
  },
  {
    // TODO 確認: 価格
    id: "fr2-pikapika",
    name: "PIKAPIKA COLLABORATION ver.",
    collab: "NewTique × FR2月桃 × ピカピカ",
    category: "T-SHIRT",
    price: null,
    status: "dm",
    where: "Instagram の DM で受付",
    note: "トリプルコラボレーション / ご購入希望の方は DM をください",
    image: "/catalog/fr2-pikapika.jpg",
    fit: "contain",
    link: { label: "DM で問い合わせる", url: INSTAGRAM_DM },
  },

  // ── 冬限定 ──
  {
    // TODO 確認: 価格
    id: "winter-longsleeve",
    name: "NewTique ロングTシャツ",
    category: "LONG SLEEVE",
    price: null,
    colors: ["ブラック", "ホワイト"],
    status: "limited",
    where: BAR_OMATSURI,
    note: "冬限定",
    image: "/catalog/winter-longsleeve.jpg",
    fit: "contain",
  },
  {
    // TODO 確認: 価格
    id: "winter-hoodie",
    name: "WEB3.0 パーカー",
    category: "HOODIE",
    price: null,
    colors: ["ブラック", "ホワイト"],
    status: "limited",
    where: BAR_OMATSURI,
    note: "冬限定",
    image: "/catalog/winter-hoodie.jpg",
    fit: "contain",
  },

  // ── 沖縄ver（Bar OMATSURI） ──
  {
    // TODO 確認: 価格
    id: "okinawa-ryuso",
    name: "WEB3.0 沖縄ver",
    category: "T-SHIRT",
    price: null,
    status: "limited",
    where: BAR_OMATSURI,
    image: "/catalog/okinawa-ryuso-tee.jpg",
    back: "/catalog/tee-back-standard.jpg",
    fit: "contain",
  },
  {
    // TODO 確認: 価格
    id: "okinawa-flower",
    name: "FinTech 沖縄ver",
    category: "T-SHIRT",
    price: null,
    status: "limited",
    where: BAR_OMATSURI,
    image: "/catalog/okinawa-flower-tee.jpg",
    back: "/catalog/tee-back-standard.jpg",
    fit: "contain",
  },

  // ── 擬人化辞典（定番） ──
  {
    id: "fintech",
    name: "Fintech GIRL Tシャツ",
    category: "T-SHIRT",
    price: 6600,
    status: "onsale",
    where: "公式オンラインストア",
    note: "ARC.001",
    image: "/catalog/fintech-tee.jpg",
    back: "/catalog/tee-back-standard.jpg",
    fit: "contain",
    link: { label: "通販サイトで購入", url: `${SHOP}/フィンテック-高品質tシャツ` },
  },
  {
    id: "web3-back",
    name: "Web 3.0 GIRL Tシャツ（バックプリント）",
    category: "T-SHIRT",
    price: 6600,
    status: "onsale",
    where: "公式オンラインストア",
    note: "ARC.002",
    image: "/catalog/web3-tee-back-front.jpg",
    back: "/catalog/web3-tee-back.jpg",
    fit: "contain",
    link: { label: "通販サイトで購入", url: `${SHOP}/web3-0-高品質tシャツ` },
  },
  {
    id: "web3-front",
    name: "Web 3.0 GIRL Tシャツ（フロントプリント）",
    category: "T-SHIRT",
    price: 6600,
    status: "onsale",
    where: "公式オンラインストア",
    note: "ARC.002",
    image: "/catalog/web3-tee-front.jpg",
    back: "/catalog/web3-tee-front-back.jpg",
    fit: "contain",
    link: { label: "通販サイトで購入", url: `${SHOP}/ハイクオリティーtシャツ` },
  },

  // ── 野球シリーズ ──
  {
    // TODO 確認: 価格
    id: "baseball-ddos",
    name: "DDoS attack",
    category: "T-SHIRT",
    price: null,
    status: "limited",
    where: BAR_OMATSURI,
    image: "/catalog/baseball-ddos-tee.jpg",
    back: "/catalog/baseball-ddos-tee-back.jpg",
    story: "「DDoS」が、Dodgersに似てたので。あと、アメリカと言えばポップコーンかなと。",
    fit: "contain",
  },
  {
    // TODO 確認: 価格
    id: "baseball-decentralized",
    name: "DECENTRALIZED",
    category: "T-SHIRT",
    price: null,
    status: "limited",
    where: BAR_OMATSURI,
    image: "/catalog/baseball-decentralized-tee.jpg",
    back: "/catalog/baseball-decentralized-tee-back.jpg",
    story: "「DECENTRALIZED」が、セントラルリーグに似てたので。野球させてみました。",
    fit: "contain",
  },
];
