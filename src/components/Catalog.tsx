"use client";

import Image from "next/image";
import { useEffect, useMemo, useState } from "react";
import { catalog, type CatalogItem, type CatalogStatus } from "@/lib/catalog";
import { SHOP_URL } from "@/lib/env";
import { SectionBar } from "./SectionBar";

// 画面に出すステータス（予約締切を過ぎたものは "closed"）
type ViewStatus = CatalogStatus | "closed";
type FilterKey = "all" | "onsale" | "preorder" | "limited" | "soon" | "soldout";

const STATUS: Record<
  ViewStatus,
  { en: string; ja: string; badge: string; filter: Exclude<FilterKey, "all"> }
> = {
  onsale: {
    en: "ON SALE",
    ja: "通販で販売中",
    badge: "bg-web3 text-ink border-ink",
    filter: "onsale",
  },
  preorder: {
    en: "PRE-ORDER",
    ja: "予約受付中",
    badge: "bg-yolk text-ink border-ink",
    filter: "preorder",
  },
  limited: {
    en: "LIMITED",
    ja: "店舗・会場限定",
    badge: "bg-fintech text-paper border-ink",
    filter: "limited",
  },
  dm: {
    en: "DM ORDER",
    ja: "DM で受付",
    badge: "bg-magenta text-paper border-ink",
    filter: "limited",
  },
  soon: {
    en: "COMING SOON",
    ja: "近日発売",
    badge: "bg-paper text-ink border-ink border-dashed",
    filter: "soon",
  },
  soldout: {
    en: "SOLD OUT",
    ja: "販売終了",
    badge: "bg-ink text-paper/70 border-ink",
    filter: "soldout",
  },
  closed: {
    en: "CLOSED",
    ja: "予約受付終了",
    badge: "bg-ink text-paper/70 border-ink",
    filter: "soldout",
  },
};

const FILTERS: { key: FilterKey; en: string; ja: string }[] = [
  { key: "all", en: "ALL", ja: "すべて" },
  { key: "onsale", en: "ON SALE", ja: "通販で販売中" },
  { key: "preorder", en: "PRE-ORDER", ja: "予約受付中" },
  { key: "limited", en: "LIMITED", ja: "店舗・DM 限定" },
  { key: "soon", en: "COMING SOON", ja: "近日発売" },
  { key: "soldout", en: "SOLD OUT", ja: "販売終了" },
];

const yen = (n: number) => `¥${n.toLocaleString("ja-JP")}`;

function viewStatus(item: CatalogItem, now: number | null): ViewStatus {
  if (item.status === "preorder" && item.preorderUntil && now !== null) {
    if (now > new Date(item.preorderUntil).getTime()) return "closed";
  }
  return item.status;
}

function deadlineLabel(iso: string, now: number | null) {
  const d = new Date(iso);
  const fmt = new Intl.DateTimeFormat("ja-JP", {
    timeZone: "Asia/Tokyo",
    month: "numeric",
    day: "numeric",
    weekday: "short",
    hour: "2-digit",
    minute: "2-digit",
  }).format(d);
  if (now !== null) {
    const left = d.getTime() - now;
    if (left > 0 && left < 86_400_000) return `本日締切 — ${fmt}`;
  }
  return `予約締切 ${fmt}`;
}

export function Catalog() {
  const [filter, setFilter] = useState<FilterKey>("all");
  // 予約締切の判定は閲覧時の時刻で行う（ビルド時の時刻だと古くなるため）
  const [now, setNow] = useState<number | null>(null);
  useEffect(() => {
    const tick = () => setNow(Date.now());
    const first = window.setTimeout(tick, 0);
    const id = window.setInterval(tick, 60_000);
    return () => {
      window.clearTimeout(first);
      window.clearInterval(id);
    };
  }, []);

  const items = useMemo(
    () => catalog.map((item) => ({ item, view: viewStatus(item, now) })),
    [now],
  );

  const counts = useMemo(() => {
    const c: Record<FilterKey, number> = {
      all: items.length,
      onsale: 0,
      preorder: 0,
      limited: 0,
      soon: 0,
      soldout: 0,
    };
    for (const { view } of items) c[STATUS[view].filter] += 1;
    return c;
  }, [items]);

  const visible =
    filter === "all" ? items : items.filter(({ view }) => STATUS[view].filter === filter);

  return (
    <section id="catalog" className="relative bg-paper">
      <SectionBar
        index="06"
        title="CATALOG — 商品カタログ"
        hint={`CATALOG.DB // ${items.length} ITEMS`}
      />
      <div className="relative dot-grid noise px-5 sm:px-10 py-16 sm:py-24">
        <div className="mx-auto max-w-6xl relative z-10">
          <p className="max-w-2xl text-sm sm:text-base leading-relaxed text-ink-soft">
            NewTique のアイテム一覧。
            <br />
            通販で買えるもの、予約受付中のもの、特定の場所でしか買えないもの。
            それぞれの買い方を、ステータスで確認できます。
          </p>

          {/* ── ステータスで絞り込み ── */}
          <div
            role="tablist"
            aria-label="ステータスで絞り込み"
            className="mt-8 flex flex-wrap gap-2"
          >
            {FILTERS.filter((f) => f.key === "all" || counts[f.key] > 0).map((f) => {
              const active = filter === f.key;
              return (
                <button
                  key={f.key}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setFilter(f.key)}
                  className={`inline-flex items-center gap-2 border-2 border-ink rounded-full px-4 py-1.5 text-xs transition ${
                    active ? "bg-ink text-paper" : "bg-paper text-ink hover:bg-ink/5"
                  }`}
                >
                  <span className="font-bebas tracking-[0.2em]">{f.en}</span>
                  <span className="opacity-70">{f.ja}</span>
                  <span
                    className={`font-bebas tabular-nums text-[10px] px-1.5 rounded-full ${
                      active ? "bg-paper text-ink" : "bg-ink text-paper"
                    }`}
                  >
                    {counts[f.key]}
                  </span>
                </button>
              );
            })}
          </div>

          {/* ── 商品一覧 ── */}
          <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
            {visible.map(({ item, view }) => (
              <CatalogCard key={item.id} item={item} view={view} now={now} />
            ))}
          </div>

          <div className="mt-12 flex flex-col items-center gap-3">
            <a
              href={SHOP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 rounded-full bg-ink text-paper px-7 py-3 text-sm font-medium tracking-wider hover:opacity-90 transition"
            >
              <BagIcon />
              SHOP / 通販サイトへ
            </a>
            <p className="text-center text-[11px] tracking-[0.15em] text-mute">
              ※ 店舗・DM 限定の商品は通販サイトでは購入できません。最新の販売情報は Instagram で告知します。
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

function CatalogCard({
  item,
  view,
  now,
}: {
  item: CatalogItem;
  view: ViewStatus;
  now: number | null;
}) {
  const s = STATUS[view];
  const ended = view === "soldout" || view === "closed";
  const isOnline = view === "onsale" || view === "preorder";
  const isDm = view === "dm";
  const [side, setSide] = useState<"front" | "back">("front");
  const src = side === "back" && item.back ? item.back : item.image;

  return (
    <article className="win-frame overflow-hidden flex flex-col">
      <div className="win-titlebar">
        <span className="truncate">{item.category}</span>
        <span className="ml-auto opacity-70 truncate">{item.collab ? "COLLAB" : "ORIGINAL"}</span>
      </div>

      <div
        className={`relative aspect-[4/5] overflow-hidden ${
          item.fit === "cover" ? "bg-ink/5" : "bg-[#fafafa]"
        }`}
      >
        <Image
          src={src}
          alt={`${item.name}${side === "back" ? "（背面）" : ""}`}
          fill
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
          className={`${item.fit === "cover" ? "object-cover" : "object-contain p-3"} ${
            ended ? "grayscale opacity-60" : ""
          }`}
        />
        <span
          className={`absolute top-3 left-3 inline-flex flex-col border-2 px-2.5 py-1 leading-tight shadow-[3px_3px_0_0_var(--color-ink)] ${s.badge}`}
        >
          <span className="font-bebas text-[11px] tracking-[0.25em]">{s.en}</span>
          <span className="text-[10px] font-medium">{s.ja}</span>
        </span>
        {item.back && (
          <div className="absolute bottom-3 right-3 flex border-2 border-ink bg-paper shadow-[3px_3px_0_0_var(--color-ink)]">
            {(["front", "back"] as const).map((v) => (
              <button
                key={v}
                type="button"
                aria-pressed={side === v}
                onClick={() => setSide(v)}
                className={`font-bebas text-[11px] tracking-[0.2em] px-2.5 py-1 transition ${
                  side === v ? "bg-ink text-paper" : "text-ink hover:bg-ink/10"
                }`}
              >
                {v === "front" ? "FRONT" : "BACK"}
              </button>
            ))}
          </div>
        )}
      </div>

      <div className="p-5 flex flex-col flex-1">
        {item.collab && (
          <p className="font-bebas text-[10px] tracking-[0.25em] text-mute">{item.collab}</p>
        )}
        <h3 className="mt-1 font-display text-lg leading-snug">{item.name}</h3>
        {item.story && (
          <div className="mt-3 border-l-4 border-fintech bg-ink/[0.04] px-3 py-2">
            <p className="font-bebas text-[10px] tracking-[0.25em] text-mute">解釈メモ — BY 松尾陽介</p>
            <p className="mt-1 text-xs leading-relaxed text-ink-soft">{item.story}</p>
          </div>
        )}

        <div className="mt-2 flex items-baseline gap-2">
          <p className="font-bebas text-xl tracking-[0.05em]">
            {item.price === null ? "PRICE TBA" : yen(item.price)}
          </p>
          {item.price !== null && <span className="text-[10px] text-mute">税込</span>}
        </div>

        <dl className="mt-3 border-t-2 border-ink/80 text-xs">
          <Row label="WHERE">
            <span className="inline-flex items-center gap-1.5">
              {isOnline ? <CartIcon /> : isDm ? <ChatIcon /> : <PinIcon />}
              {item.where}
            </span>
          </Row>
          {item.colors && item.colors.length > 0 && (
            <Row label="COLOR">{item.colors.join(" / ")}</Row>
          )}
          {view === "preorder" && item.preorderUntil && (
            <Row label="DEADLINE">
              <span className="font-medium text-ink">{deadlineLabel(item.preorderUntil, now)}</span>
            </Row>
          )}
          {item.note && <Row label="NOTE">{item.note}</Row>}
        </dl>

        <div className="mt-auto pt-4">
          {item.link && !ended ? (
            <a
              href={item.link.url}
              target="_blank"
              rel="noopener noreferrer"
              className={`inline-flex w-full items-center justify-center gap-2 rounded-full border-2 border-ink px-4 py-2.5 text-xs sm:text-sm font-medium tracking-wider transition ${
                isOnline || isDm ? "bg-ink text-paper hover:opacity-90" : "hover:bg-ink hover:text-paper"
              }`}
            >
              {isOnline && <BagIcon />}
              {isDm && <ChatIcon />}
              {item.link.label}
              <span aria-hidden>↗</span>
            </a>
          ) : (
            <p className="w-full text-center rounded-full border-2 border-dashed border-ink/30 px-4 py-2.5 text-xs text-mute">
              {view === "closed" ? "予約受付は終了しました" : ended ? "販売は終了しました" : view === "soon" ? "発売情報は Instagram で告知" : "通販での取り扱いはありません"}
            </p>
          )}
        </div>
      </div>
    </article>
  );
}

function Row({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div className="py-2 border-b border-ink/15 grid grid-cols-[72px_1fr] gap-3">
      <dt className="font-bebas text-[10px] tracking-[0.2em] text-mute pt-0.5">{label}</dt>
      <dd className="text-ink-soft leading-relaxed">{children}</dd>
    </div>
  );
}

function BagIcon() {
  return (
    <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
      <path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z" />
      <line x1="3" y1="6" x2="21" y2="6" />
      <path d="M16 10a4 4 0 0 1-8 0" />
    </svg>
  );
}

function CartIcon() {
  return (
    <svg viewBox="0 0 24 24" width="13" height="13" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden className="shrink-0">
      <circle cx="9" cy="21" r="1" />
      <circle cx="20" cy="21" r="1" />
      <path d="M1 1h4l2.7 13.4a2 2 0 0 0 2 1.6h9.7a2 2 0 0 0 2-1.6L23 6H6" />
    </svg>
  );
}

function ChatIcon() {
  return (
    <svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden className="shrink-0">
      <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
    </svg>
  );
}

function PinIcon() {
  return (
    <svg viewBox="0 0 24 24" width="13" height="13" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden className="shrink-0">
      <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
      <circle cx="12" cy="10" r="3" />
    </svg>
  );
}
