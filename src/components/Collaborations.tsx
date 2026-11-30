import { SectionBar } from "./SectionBar";

// ─────────────────────────────────────────────────────────────
// 公開済みのコラボ（実績・発表済み）
// ─────────────────────────────────────────────────────────────
type Collab = {
  no: string;
  partner: string;
  partnerNote: string;
  status: "done" | "announced" | "onsale";
  period: string;
  headline: string;
  body: string;
  details: { label: string; value: string }[];
  link: string;
  shop?: { label: string; url: string };
};

const collabs: Collab[] = [
  {
    no: "GUEST.01",
    partner: "#FR2",
    partnerNote: "STREET CULTURE",
    status: "onsale",
    period: "ON SALE — 2026.10.17",
    headline: "3つのデザイン。3つの特別なコラボレーション。",
    body: "独自の世界観でストリートカルチャーを発信する #FR2 とタッグ。さらに、松尾陽介の先輩・入江さんが代表を務める株式会社ピカピカとのトリプルコラボも実現。",
    details: [
      { label: "① NewTique × #FR2", value: "Bunny Girl Tシャツ（ブラック / ホワイト）¥9,900 税込 — 数量限定。3種のうち唯一オンラインで購入可能" },
      { label: "② OKINAWA LIMITED ver.", value: "NewTique × #FR2月桃 — FR2月桃（那覇・牧志）で販売（オンライン販売なし）" },
      { label: "③ PIKAPIKA COLLABORATION ver.", value: "NewTique × FR2月桃 × ピカピカ — ご購入は Instagram の DM で受付" },
    ],
    link: "https://www.instagram.com/newtique0701/p/DeZIMJoiOCD/",
    shop: {
      label: "① をオンラインストアで購入する",
      url: "https://shop.newtique.jp/products/fr2-newtique-bunny-girl-tshirt",
    },
  },
  {
    no: "GUEST.04",
    partner: "MADE IN WORLD&CO",
    partnerNote: "GLOBAL CRAFT",
    status: "done",
    period: "2026.10.10 — 10.12",
    headline: "SPECIAL COLLABORATION POP UP @ EBISU「FOR4」",
    body: "「ファッションを通して世界を繋ぐ」MADE IN WORLD&CO との限定コラボアイテムを、恵比寿 FOR4 の POP UP で初公開。3日間、先行予約と数量限定の当日販売を行いました。",
    details: [
      { label: "ITEMS", value: "クルーネックスウェット / Tシャツ / キャップ" },
      { label: "VENUE", value: "FOR4（東京都渋谷区恵比寿西）" },
      { label: "SALES", value: "POP UP 先行予約 + 各日数量限定の当日販売" },
    ],
    link: "https://www.instagram.com/newtique0701/p/Ddqvc-5E1zA/",
  },
];

// ─────────────────────────────────────────────────────────────
// 正式発表前のゲスト（伏字＋ヒントで提示）
// ─────────────────────────────────────────────────────────────
type Guest = {
  no: string;
  hint: string;
  context: string;
};

const guests: Guest[] = [
  { no: "GUEST.02", hint: "I•••E S.", context: "COMEDIAN / 元・芸人" },
  { no: "GUEST.03", hint: "S••NA", context: "WELLNESS / 整う文化" },
];

const STATUS_LABEL: Record<Collab["status"], string> = {
  done: "ARCHIVED — 開催終了",
  announced: "ANNOUNCED — 発表済み",
  onsale: "ON SALE — 販売中",
};

export function Collaborations() {
  return (
    <section id="collaborations" className="relative bg-paper">
      <SectionBar
        index="04"
        title="GUEST INTERPRETERS — コラボレーション"
        hint={`GUESTS.DIR // ${collabs.length} UNLOCKED / ${guests.length} REDACTED`}
      />
      <div className="relative dot-grid noise px-5 sm:px-10 py-16 sm:py-24">
        <div className="mx-auto max-w-6xl relative z-10">
          <p className="max-w-2xl text-sm sm:text-base leading-relaxed text-ink-soft">
            外から文脈を借りる「ゲスト解釈者」。
            <br />
            伏字だったゲストが、ひとつずつ正体を明かしはじめました。
          </p>

          {/* ── 公開済みコラボ ── */}
          <div className="mt-10 grid grid-cols-1 lg:grid-cols-2 gap-6 sm:gap-8">
            {collabs.map((c) => (
              <CollabCard key={c.no} c={c} />
            ))}
          </div>

          {/* ── 伏字のゲスト ── */}
          <div className="mt-14">
            <p className="font-bebas text-[10px] sm:text-xs tracking-[0.3em] text-mute">
              ▸ STILL REDACTED — 推測の余地は、誤読の余地。
            </p>
            <div className="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6">
              {guests.map((g) => (
                <article key={g.no} className="win-frame overflow-hidden">
                  <div className="win-titlebar">
                    <span>{g.no}</span>
                    <span className="ml-auto opacity-70">{"// TBA"}</span>
                  </div>
                  <div className="relative overflow-hidden bg-paper scanlines">
                    <div
                      aria-hidden
                      className="absolute inset-0 opacity-10"
                      style={{
                        background:
                          "repeating-linear-gradient(45deg, var(--color-ink) 0, var(--color-ink) 1px, transparent 1px, transparent 14px)",
                      }}
                    />
                    <div className="relative flex items-center gap-5 px-5 py-6">
                      <p className="font-display text-3xl sm:text-4xl leading-none tabular-nums">
                        {g.hint}
                      </p>
                      <div>
                        <p className="font-bebas text-[9px] sm:text-[10px] tracking-[0.3em] text-mute">
                          REDACTED
                        </p>
                        <p className="mt-1 font-bebas text-[10px] tracking-[0.25em] text-ink-soft">
                          {g.context}
                        </p>
                      </div>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>

          <p className="mt-10 text-center text-xs tracking-[0.2em] text-mute">
            最新情報は{" "}
            <a
              href="https://www.instagram.com/NEWTIQUE0701/"
              target="_blank"
              rel="noopener noreferrer"
              className="underline hover:text-ink"
            >
              INSTAGRAM
            </a>{" "}
            にて順次
          </p>
        </div>
      </div>
    </section>
  );
}

function CollabCard({ c }: { c: Collab }) {
  const isDone = c.status === "done";
  return (
    <article className="win-frame overflow-hidden flex flex-col">
      <div className="win-titlebar">
        <span>{c.no}</span>
        <span className="ml-auto opacity-70">{`// ${c.period}`}</span>
      </div>

      {/* 正体を明かす帯 */}
      <div className="relative bg-ink text-paper scanlines px-5 sm:px-6 py-6 sm:py-7">
        <p className="font-bebas text-[10px] tracking-[0.3em] text-paper/55">
          <span className="line-through opacity-60">REDACTED</span>
          <span className="ml-2">→ UNLOCKED</span>
        </p>
        <p className="mt-2 font-bebas text-[11px] sm:text-xs tracking-[0.3em] text-paper/70">
          NEWTIQUE ×
        </p>
        <p className="mt-1 font-display text-3xl sm:text-4xl leading-none break-words">
          {c.partner}
        </p>
        <p className="mt-3 font-bebas text-[10px] tracking-[0.25em] text-paper/60">
          {c.partnerNote}
        </p>
        <span
          className={`absolute top-4 right-4 sm:top-5 sm:right-5 inline-block font-bebas text-[10px] tracking-[0.25em] px-2 py-0.5 border ${
            isDone
              ? "border-paper/50 text-paper/80"
              : "border-fintech text-fintech"
          }`}
        >
          {STATUS_LABEL[c.status]}
        </span>
      </div>

      <div className="p-5 sm:p-6 flex flex-col flex-1">
        <p className="font-display text-base sm:text-lg leading-snug">
          {c.headline}
        </p>
        <p className="mt-3 text-sm leading-relaxed text-ink-soft">{c.body}</p>

        <dl className="mt-5 border-t-2 border-ink/80">
          {c.details.map((d) => (
            <div
              key={d.label}
              className="py-3 border-b border-ink/15 grid grid-cols-1 sm:grid-cols-[minmax(0,200px)_1fr] gap-1 sm:gap-4"
            >
              <dt className="font-bebas text-[11px] tracking-[0.2em] text-ink">
                {d.label}
              </dt>
              <dd className="text-xs sm:text-sm text-ink-soft leading-relaxed">
                {d.value}
              </dd>
            </div>
          ))}
        </dl>

        <div className="mt-auto pt-5 flex flex-wrap gap-3">
          {c.shop && (
            <a
              href={c.shop.url}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-xs sm:text-sm font-medium tracking-wider bg-ink text-paper border-2 border-ink rounded-full px-5 py-2 hover:opacity-90 transition"
            >
              <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
                <path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z" />
                <line x1="3" y1="6" x2="21" y2="6" />
                <path d="M16 10a4 4 0 0 1-8 0" />
              </svg>
              {c.shop.label}
            </a>
          )}
          <a
            href={c.link}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 font-bebas text-xs tracking-[0.25em] border-2 border-ink rounded-full px-4 py-2 hover:bg-ink hover:text-paper transition"
          >
            {isDone ? "POP UP の記録を見る" : "発表投稿を見る"}
            <span aria-hidden>↗</span>
          </a>
        </div>
      </div>
    </article>
  );
}
