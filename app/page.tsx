"use client";

import { useRef, useState } from "react";
import Link from "next/link";
import { DASHBOARD, DEMO_NOW, FACILITIES, INCIDENT, formatCapacity, judgmentLabel } from "@/data/suirei";
import styles from "./landing.module.css";

const GYM = FACILITIES.find((facility) => facility.id === INCIDENT.facilityId)!;
const POINTS = [
  {
    group: "施設一覧・ダッシュボード",
    title: "平常時と災害時の表示切替",
    description: "施設一覧を切り替えると、平常時の点検期限と、災害時の開設判定・収容定員を確認できます。",
    steps: ["消防設備・非常用発電機など5項目の点検記録と期限を確認", "災害時に切り替え、施設の開設判定と収容定員を確認"],
    links: [{ label: "施設一覧を開く", href: "/console/facilities" }]
  },
  {
    group: "インシデント・画像確認",
    title: "現場画像と点検記録の自動照合",
    description: "監視カメラの抽出静止画と過去の点検記録を関連付け、優先して確認するインシデントを表示します。",
    steps: ["3地点の静止画と相関マップを切り替えて確認", "推奨アクションをチェックし、対応の進捗を確認"],
    links: [{ label: "インシデントを開く", href: "/console/incident" }, { label: "画像確認を開く", href: "/console/review" }]
  },
  {
    group: "書類・AIアシスタント",
    title: "開設記録・点検簿とAIアシスタント",
    description: "避難所開設記録（下書き）と施設点検記録簿を確認できます。AIアシスタントでは、登録された記録に基づく回答を確認できます。",
    steps: ["開設記録の下書きと確認押印欄を確認", "開設可能な代替施設をAIに質問し、回答の根拠を確認"],
    links: [{ label: "書類を開く", href: "/console/documents" }, { label: "AIアシスタントを開く", href: "/console/assistant" }]
  }
];

export default function HomePage() {
  const [daily, setDaily] = useState(false);
  const [active, setActive] = useState<number | "start">("start");
  const dialog = useRef<HTMLDialogElement>(null);
  const point = typeof active === "number" ? POINTS[active] : undefined;
  const mode = daily ? "平常時" : "災害時";
  const context = daily ? "定期点検" : "台風第14号接近";
  const entry = daily ? "/console/facilities?view=daily" : "/console";

  function openPreview(next: number | "start") {
    setActive(next);
    dialog.current?.showModal();
  }

  return (
    <div className={styles.landing} data-mode={daily ? "daily" : "disaster"}>
      <header className={styles.header}>
        <div className={styles.frame}>
          <div className={styles.brand}>
            <span className="brandMark" aria-hidden="true" />
            <strong>防災施設コンソール</strong>
            <span className={styles.model}>翠嶺市｜デモ環境</span>
          </div>
          <div className={styles.headerStatus}>
            <span className={styles.clock}>デモの基準日時 <strong>{DEMO_NOW}</strong></span>
            <span className={styles.mode} aria-live="polite"><i aria-hidden="true" />{mode}<span className={styles.modeContext}>｜{context}</span></span>
          </div>
        </div>
      </header>
      <main>
        <section className={`${styles.frame} ${styles.hero}`} aria-labelledby="landing-title">
          <div className={styles.photo}>
            <img src="/img/a1.png" alt="翠嶺市総合体育館の外観" fetchPriority="high" />
          </div>
          <div className={styles.copy}>
            <p className={styles.eyebrow}>自治体の防災施設管理</p>
            <h1 id="landing-title"><span>災害時の判断を支えるのは、</span><span>日頃の点検記録です。</span></h1>
            <p>総合体育館、公民館、福祉センターの点検記録と、監視カメラの抽出静止画をまとめています。災害時は、避難所の開設判定とその根拠を確認できます。</p>
          </div>
          <div className={styles.hud}>
            <span className={styles.hudMode}><i aria-hidden="true" />{mode}｜{context}</span>
            <div className={styles.hudCard} aria-live="polite">
              <div>
                <strong>{INCIDENT.facilityName}の外観</strong>
                <span>{daily ? "点検記録を表示中" : `${judgmentLabel(INCIDENT.judgment)}（収容定員${formatCapacity(GYM.capacity ?? 0)}名）`}</span>
              </div>
              <p>{daily ? GYM.record : <>搬入口の車両・非常口前の備品・発電機の点検期限切れ <b>{INCIDENT.id}</b></>}</p>
            </div>
          </div>
          <div className={styles.controls}>
            <div className={styles.actions}>
              <button type="button" className={styles.primary} onClick={() => openPreview("start")}>コンソールを開く <b aria-hidden="true">→</b></button>
              <button type="button" className={styles.secondary} aria-pressed={daily} onClick={() => setDaily(!daily)}>
                <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M8 7h12m-4-4 4 4-4 4m0 6H4m4 4-4-4 4-4" />
                </svg>
                平常時・災害時を切り替える
              </button>
            </div>
            <dl className={styles.specs}>
              <div><dt>対象自治体</dt><dd>翠嶺市<small>デモデータ</small></dd></div>
              <div><dt>管理施設数</dt><dd>{DASHBOARD.facilities} 施設<small>指定避難所 {DASHBOARD.shelters}</small></dd></div>
              <div><dt>所要時間の目安</dt><dd>約2分<small>登録不要</small></dd></div>
            </dl>
          </div>
        </section>
        <section className={styles.highlights} aria-labelledby="highlights-title">
          <div className={styles.frame}>
            <div className={styles.highlightsHeader}>
              <h2 id="highlights-title">約2分で確認できる3つのポイント</h2>
              <p>機能を選択すると、確認手順と対象画面へのリンクを表示します。</p>
            </div>
            <div className={styles.cards}>
              {POINTS.map((item, index) => (
                <button key={item.title} type="button" className={styles.card} onClick={() => openPreview(index)}>
                  <span>{item.group}</span>
                  <strong>{item.title}</strong>
                  <span>{item.description}</span>
                  <span className={styles.cardAction}>確認手順を見る <b aria-hidden="true">→</b></span>
                </button>
              ))}
            </div>
          </div>
        </section>
      </main>
      <footer className={styles.footer}>
        <div className={styles.frame}>
          <span>翠嶺市はデモ用の架空自治体です。施設情報と点検記録にはデモデータを使用しています。</span>
          <span>デモの基準日時 {DEMO_NOW}</span>
        </div>
      </footer>
      <dialog ref={dialog} className={styles.dialog} aria-labelledby="landing-dialog-title"
        onClick={(event) => { if (event.target === event.currentTarget) dialog.current?.close(); }}>
        <div>
          <header>
            <h2 id="landing-dialog-title">{point?.title ?? "デモを開始する"}</h2>
            <button type="button" aria-label="閉じる" onClick={() => dialog.current?.close()}>×</button>
          </header>
          <div className={styles.dialogBody}>
            {point ? (
              <>
                <p>{point.description}</p>
                <ol>{point.steps.map((step) => <li key={step}>{step}</li>)}</ol>
              </>
            ) : (
              <>
                <p>翠嶺市のデモデータを、{mode}（{context}）の設定で表示します。</p>
                <dl className={styles.dialogFacts}>
                  <div><dt>開始画面</dt><dd>{daily ? "施設一覧" : "統合ダッシュボード"}</dd></div>
                  <div><dt>所要時間の目安</dt><dd>約2分（登録不要）</dd></div>
                </dl>
              </>
            )}
            <div className={styles.dialogActions}>
              {(point?.links ?? [{ label: "コンソールへ進む", href: entry }]).map((link, index) => (
                <Link key={link.href} className={index ? styles.secondary : styles.primary} href={link.href}
                  onClick={() => dialog.current?.close()}>{link.label}</Link>
              ))}
            </div>
          </div>
        </div>
      </dialog>
    </div>
  );
}
