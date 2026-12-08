"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { StillFrame } from "@/components/StillFrame";
import { useReview } from "@/components/ReviewState";
import { DEMO_DATE, INCIDENT, REVIEW_DECISION_LABELS, REVIEW_ITEMS, type ReviewDecision, type ReviewItem } from "@/data/suirei";
import styles from "./ReviewView.module.css";

const STATUS_LABEL = { all: "すべて", ...REVIEW_DECISION_LABELS };
const FILTERS = ["all", "pending", "needed", "ok"] as const;
const FACILITY_NAMES = [...new Set(REVIEW_ITEMS.map((item) => item.facilityName))];
const ACTIONS = ["needed", "ok"] as const;

function historyText(item: ReviewItem, decision: ReviewDecision) {
  if (decision === "needed" && item.decidedNote) return item.decidedNote;
  if (decision === "pending") return `${REVIEW_DECISION_LABELS.pending}（職員の判定待ち）`;
  return `${REVIEW_DECISION_LABELS[decision]}（高木）`;
}

function StatusBadge({ decision }: { decision: ReviewDecision }) {
  return <span className={styles.status} data-decision={decision}>{STATUS_LABEL[decision]}</span>;
}

function ReviewImage({ item }: { item: ReviewItem }) {
  return (
    <div className={styles.imageStage} data-ratio={item.ratio}>
      <StillFrame src={item.file} fileName={item.fileName} ratio={item.ratio} box={item.box} label={item.label} />
    </div>
  );
}

function ImageMetadata({ item }: { item: ReviewItem }) {
  const camera = INCIDENT.frames.find((entry) => entry.file === item.file);
  return (
    <div className={styles.metadata}>
      {camera ? <><span>撮影日時：{DEMO_DATE} {camera.time}</span><span>カメラID：{camera.cameraId}</span></>
        : <span>画像ファイル：{item.fileName}</span>}
    </div>
  );
}

function DecisionButtons({ item, decision }: { item: ReviewItem; decision: ReviewDecision }) {
  const { setDecision } = useReview();
  return (
    <div className={styles.actions} role="group" aria-label={`${item.facilityName} ${item.place}の判定`}>
      {ACTIONS.map((action) => (
        <button key={action} type="button" data-action={action} aria-pressed={decision === action}
          onClick={() => setDecision(item.id, action)}>
          <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinejoin="round">
            {action === "needed" ? <path d="M12 4 2.5 20h19L12 4zm0 6v4m0 2v1" /> : <path d="m5 13 4 4L19 7" />}
          </svg>
          {STATUS_LABEL[action]}
        </button>
      ))}
    </div>
  );
}

function ReviewDialog({ item, editingMemo, onClose }: { item: ReviewItem; editingMemo: boolean; onClose: () => void }) {
  const { decisions, memos, setMemo } = useReview();
  const [draft, setDraft] = useState(memos[item.id] ?? "");
  const [saved, setSaved] = useState(false);
  const dialog = useRef<HTMLDialogElement>(null);
  const memoInput = useRef<HTMLTextAreaElement>(null);
  const decision = decisions[item.id];

  useEffect(() => {
    const element = dialog.current;
    element?.showModal();
    if (editingMemo) memoInput.current?.focus();
    return () => element?.close();
  }, [editingMemo]);

  return (
    <dialog ref={dialog} className={styles.dialog} aria-labelledby="review-dialog-title"
      onCancel={(event) => { event.preventDefault(); onClose(); }}
      onClick={(event) => { if (event.target === event.currentTarget) onClose(); }}>
      <div className={styles.dialogPanel}>
        <header className={styles.dialogHeader}>
          <StatusBadge decision={decision} />
          <h3 id="review-dialog-title">{item.facilityName}　{item.place}</h3>
          <button type="button" className={styles.close} aria-label="閉じる" onClick={onClose}>×</button>
        </header>
        <div className={styles.dialogBody}>
          <div className={styles.preview}>
            <ReviewImage item={item} />
            <ImageMetadata item={item} />
          </div>
          <div className={styles.details}>
            <div className={styles.summary}>
              <span>AIの検知内容</span>
              <strong>{item.label ?? item.place}</strong>
              <span className={styles.knowledge}>参照ID {item.knowledge}</span>
            </div>
            <p><strong>判定履歴：</strong>{historyText(item, decision)}</p>
            {item.id === "van" ? <Link className="linkish" href="/console/documents">書類を開く</Link> : null}
            <form className={styles.memo} onSubmit={(event) => {
              event.preventDefault();
              setMemo(item.id, draft.trim());
              setSaved(true);
            }}>
              <label htmlFor="review-memo">確認メモ（任意）</label>
              <textarea id="review-memo" ref={memoInput} rows={3} value={draft}
                placeholder="現地への連絡事項や、対応した内容を入力してください。"
                onChange={(event) => { setDraft(event.target.value); setSaved(false); }} />
              <div><span role="status">{saved ? "メモを保存しました。" : ""}</span><button type="submit">メモを保存</button></div>
            </form>
            <div className={styles.finalDecision}>
              <strong>職員の判定</strong>
              <DecisionButtons item={item} decision={decision} />
            </div>
          </div>
        </div>
      </div>
    </dialog>
  );
}

export function ReviewView() {
  const { decisions, order, pendingCount, memos } = useReview();
  const [filter, setFilter] = useState<(typeof FILTERS)[number]>("all");
  const [facility, setFacility] = useState("");
  const [query, setQuery] = useState("");
  const [filtersOpen, setFiltersOpen] = useState(false);
  const [preview, setPreview] = useState<{ item: ReviewItem; editingMemo: boolean } | null>(null);
  const counts = {
    all: order.length,
    pending: pendingCount,
    needed: Object.values(decisions).filter((value) => value === "needed").length,
    ok: Object.values(decisions).filter((value) => value === "ok").length
  };
  const search = query.trim().toLowerCase();
  const items = order.filter((item) =>
    (filter === "all" || decisions[item.id] === filter) &&
    (!facility || item.facilityName === facility) &&
    [item.facilityName, item.place, item.label, item.knowledge].some((value) => value?.toLowerCase().includes(search))
  );

  return (
    <section className={styles.view}>
      <div className={styles.heading}>
        <h2>画像確認</h2>
        <p>AIが検知した内容を画像で確認し、職員が「対応が必要」または「問題なし」を選択します。</p>
        <span aria-live="polite">表示：<strong>{items.length}</strong>/{order.length}件</span>
        <button type="button" className={styles.filterToggle} aria-expanded={filtersOpen}
          aria-controls="review-search-tools" onClick={() => setFiltersOpen(!filtersOpen)}>
          絞り込み{facility || query.trim() ? "（適用中）" : ""}
        </button>
      </div>
      <div className={styles.toolbar}>
        <div className={styles.filters} role="group" aria-label="判定状況で絞り込み">
          {FILTERS.map((value) => (
            <button key={value} type="button" aria-pressed={filter === value} onClick={() => setFilter(value)}>
              {STATUS_LABEL[value]} <span>{counts[value]}</span>
            </button>
          ))}
        </div>
        <div className={styles.searchTools} id="review-search-tools" data-open={filtersOpen}>
          <select aria-label="施設で絞り込み" value={facility} onChange={(event) => setFacility(event.target.value)}>
            <option value="">すべての施設</option>
            {FACILITY_NAMES.map((name) => <option key={name}>{name}</option>)}
          </select>
          <div className={styles.search}>
            <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <circle cx="10" cy="10" r="6" /><path d="m15 15 5 5" />
            </svg>
            <input aria-label="場所・検知内容・参照IDで検索" placeholder="場所・検知内容・参照IDで検索"
              value={query} onChange={(event) => setQuery(event.target.value)} />
            {query ? <button type="button" aria-label="検索語をクリア" onClick={() => setQuery("")}>×</button> : null}
          </div>
        </div>
      </div>
      <div className={styles.scroll}>
        {items.length ? (
          <div className={styles.grid}>
            {items.map((item) => {
              const decision = decisions[item.id];
              return (
                <article key={item.id} className={styles.card}>
                  <div className={styles.cardImage}>
                    <ReviewImage item={item} />
                    <StatusBadge decision={decision} />
                    <button type="button" className={styles.enlarge} aria-label={`${item.place}の画像を拡大`}
                      onClick={() => setPreview({ item, editingMemo: false })}>
                      <span>
                        <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                          <circle cx="10" cy="10" r="6" /><path d="m15 15 5 5M10 7v6M7 10h6" />
                        </svg>
                        拡大
                      </span>
                    </button>
                  </div>
                  <div className={styles.cardBody}>
                    <div className={styles.cardHeading}>
                      <h3>{item.facilityName}　{item.place}</h3>
                      <button type="button" className={styles.editMemo} onClick={() => setPreview({ item, editingMemo: true })}>メモを編集</button>
                    </div>
                    <div className={styles.tags}>
                      <span>AIの検知内容：{item.label ?? item.place}</span>
                      <span className={styles.knowledge}>参照ID {item.knowledge}</span>
                    </div>
                    <div className={styles.cardInfo}>
                      <ImageMetadata item={item} />
                      <p>判定結果：<span data-decision={decision}>{historyText(item, decision)}</span>
                        {item.id === "van" ? <Link className="linkish" href="/console/documents">書類を開く</Link> : null}
                      </p>
                      {memos[item.id] ? <p className={styles.memoExcerpt} title={memos[item.id]}>メモ：{memos[item.id]}</p> : null}
                    </div>
                  </div>
                  <footer className={styles.cardFooter}><DecisionButtons item={item} decision={decision} /></footer>
                </article>
              );
            })}
          </div>
        ) : (
          <div className={styles.empty}>
            <p>条件に一致する画像はありません。</p>
            <button type="button" onClick={() => { setFilter("all"); setFacility(""); setQuery(""); }}>
              絞り込みを解除
            </button>
          </div>
        )}
      </div>
      {preview ? <ReviewDialog {...preview} onClose={() => setPreview(null)} /> : null}
    </section>
  );
}
