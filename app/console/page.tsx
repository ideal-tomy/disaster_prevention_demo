"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useDocumentStamps } from "@/components/DocumentStampState";
import { useIncidentStatus } from "@/components/IncidentState";
import { useIntegrations } from "@/components/IntegrationState";
import { useReview } from "@/components/ReviewState";
import {
  DEMO_CLOCK, DEMO_DATE, FACILITIES, FACILITY_DOCUMENTS, INCIDENT,
  formatCapacity, judgmentLabel, type CheckCells, type Judgment
} from "@/data/suirei";
import styles from "./dashboard.module.css";

const SHELTERS = FACILITIES.filter((facility) => facility.shelter);
const KINDS = ["usable", "conditional", "unusable", "unknown"] as const;
const GROUPS = KINDS.map((kind) => ({ kind, facilities: SHELTERS.filter((facility) => facility.judgment === kind) }));
const LABELS = { usable: "使える", conditional: "条件付き", unusable: "使えない", unknown: "確認できていない" };
const CAPACITY = GROUPS[0].facilities.reduce((sum, facility) => sum + (facility.capacity ?? 0), 0);
const INTEGRATION_STATUS = { connected: "✓ 連携済", checking: "確認中", unlinked: "紙のまま" };
const EQUIPMENT: { key: keyof CheckCells; label: string }[] = [
  { key: "fire", label: "消防" }, { key: "gen", label: "発電機" }, { key: "tank", label: "受水槽" },
  { key: "wall", label: "外壁" }, { key: "door", label: "扉" }
];
const [generatorRecord, exitRecord] = FACILITY_DOCUMENTS.gym.evidences;

function MapBackground() {
  return (
    <svg className={styles.mapArt} viewBox="0 0 800 370" aria-hidden="true">
      <defs><pattern id="dashboard-map-grid" width="40" height="40" patternUnits="userSpaceOnUse">
        <path d="M40 0H0V40" fill="none" stroke="#e2e8f0" strokeWidth=".8" />
      </pattern></defs>
      <rect width="800" height="370" fill="url(#dashboard-map-grid)" />
      <path d="M110 45Q380 15 670 50Q755 170 715 315Q420 355 125 325Q45 205 110 45Z"
        fill="#ffffffb8" stroke="#cbd5e1" strokeWidth="1.5" strokeDasharray="5 4" />
      <path d="M45 275C185 255 295 215 415 175S645 105 765 72" fill="none" stroke="#bae6fd" strokeWidth="18" strokeLinecap="round" />
      <path d="M45 275C185 255 295 215 415 175S645 105 765 72" fill="none" stroke="#7dd3fc" strokeWidth="2" />
      <text x="588" y="102" fill="#0369a1" transform="rotate(-14 588 102)">翠嶺川</text>
      <path d="M388 20 395 350M60 188 745 184" stroke="#cbd5e1" strokeWidth="3.5" />
      <path d="M215 50 235 325M565 55 555 320" stroke="#e2e8f0" strokeWidth="2" />
      <g fill="#475569" textAnchor="middle">
        <text x="390" y="31">北部</text><text x="396" y="186">中央</text><text x="730" y="180">東部</text>
        <text x="69" y="179">西部</text><text x="395" y="349">南部</text>
      </g>
    </svg>
  );
}

function ActionIcon({ download = false }: { download?: boolean }) {
  return <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    {download ? <path d="M6 3h8l4 4v14H6zM12 9v8m-3-3 3 3 3-3" />
      : <path d="M4 4v6h6m10 10v-6h-6M4 10a8 8 0 0 1 14-4m2 8a8 8 0 0 1-14 4" />}
  </svg>;
}

function exportSummary() {
  const rows = [
    ["基準日時", "施設", "開設判定", "収容定員", "記録"],
    ...SHELTERS.map((facility) => [
      `${DEMO_DATE} ${DEMO_CLOCK}`, facility.name, judgmentLabel(facility.judgment), facility.capacity ?? "", facility.reason
    ])
  ];
  const csv = rows.map((row) => row.map((value) => `"${String(value).replaceAll('"', '""')}"`).join(",")).join("\r\n");
  const url = URL.createObjectURL(new Blob(["\uFEFF", csv], { type: "text/csv;charset=utf-8" }));
  const anchor = document.createElement("a");
  anchor.href = url;
  anchor.download = "避難所開設サマリー.csv";
  anchor.click();
  window.setTimeout(() => URL.revokeObjectURL(url), 1000);
}

export default function DashboardPage() {
  const router = useRouter();
  const { confirmed } = useIncidentStatus();
  const { decisions, order, pendingCount } = useReview();
  const { stamps } = useDocumentStamps();
  const { systems } = useIntegrations();
  const connected = systems.filter((system) => system.status === "connected").length;
  const [filter, setFilter] = useState<Judgment | "all">("all");
  const [selected, setSelected] = useState<string>(INCIDENT.facilityId);
  const [notice, setNotice] = useState("");
  const dialog = useRef<HTMLDialogElement>(null);
  const facility = SHELTERS.find((item) => item.id === selected) ?? SHELTERS[0];
  const isIncident = facility.id === INCIDENT.facilityId;
  const pendingImages = order.filter((item) => decisions[item.id] === "pending");
  const queueCount = pendingCount + Number(!confirmed) + Number(!stamps.gym);
  const notes: Record<Judgment, string> = {
    usable: `収容 ${formatCapacity(CAPACITY)} 名`,
    conditional: "開設数に入れない",
    unusable: GROUPS[2].facilities.map((item) => item.name).join("・"),
    unknown: "記録がない・未連絡"
  };

  useEffect(() => {
    if (!notice) return;
    const timer = window.setTimeout(() => setNotice(""), 4000);
    return () => window.clearTimeout(timer);
  }, [notice]);

  function chooseFilter(next: Judgment | "all") {
    setFilter(next);
    if (next !== "all" && facility.judgment !== next) {
      const match = SHELTERS.find((item) => item.judgment === next);
      if (match) setSelected(match.id);
    }
  }

  function openIncident() {
    dialog.current?.showModal();
  }

  return (
    <section className={styles.dashboard}>
      <header className={styles.heading}>
        <div><h2>統合ダッシュボード</h2><p>開設できる場所と、記録がない場所（最終更新 {DEMO_CLOCK}）</p></div>
        <div>
          <button type="button" className={styles.button} onClick={() => {
            router.refresh();
            setNotice(`デモ基準時刻 ${DEMO_CLOCK} の施設・連携状況を表示しています`);
          }}><ActionIcon />最新状態に更新</button>
          <button type="button" className={styles.primary} onClick={() => {
            exportSummary();
            setNotice("避難所開設サマリーをCSVで出力しました");
          }}><ActionIcon download />避難所開設サマリー出力</button>
        </div>
      </header>
      <section className={styles.alert} aria-labelledby="dashboard-incident-title">
        <img src={INCIDENT.frames[0].file} alt="" />
        <div className={styles.alertBody}>
          <div className={styles.alertTags}>
            <span className={styles.incidentId}>{INCIDENT.id}</span>
            <span className={styles.tag} data-kind="conditional">{judgmentLabel(INCIDENT.judgment)}</span>
            <span className={styles.tag} data-kind="purple" title={INCIDENT.confidenceNote}>関連付け {INCIDENT.confidence}%</span>
            <span className={styles.tag} data-kind={confirmed ? "usable" : "unusable"}>{confirmed ? "確認済み" : "要対応"}</span>
          </div>
          <h3 id="dashboard-incident-title">{INCIDENT.headline}</h3>
          <p><strong>{INCIDENT.facilityName}</strong> ・ {INCIDENT.frames[0].time} 車両検知 ・ {INCIDENT.frames[2].time} 非常口前備品 ・ 非常用発電機 期限切れ（2026/08/28）</p>
        </div>
        <button type="button" className={styles.alertButton} onClick={openIncident}>インシデント詳細へ →</button>
      </section>
      <section className={styles.kpis} aria-label="指定避難所の判定別件数">
        {GROUPS.map(({ kind, facilities }) => (
          <button key={kind} type="button" className={styles.kpi} data-kind={kind} aria-pressed={filter === kind}
            onClick={() => chooseFilter(filter === kind ? "all" : kind)}>
            <div><strong><i />{LABELS[kind]}</strong><span className={styles.tag} data-kind={kind}>{Math.round(facilities.length / SHELTERS.length * 100)}%</span></div>
            <div className={styles.metric}><strong>{facilities.length}<small>施設</small></strong>{kind === "usable" ? <span>{notes[kind]}</span> : null}</div>
            {kind === "usable" ? <progress aria-label="使える施設の割合" value={facilities.length} max={SHELTERS.length} />
              : <span className={styles.kpiNote}>{notes[kind]}</span>}
          </button>
        ))}
      </section>
      <div className={styles.layout}>
        <section className={styles.card} aria-labelledby="dashboard-map-title">
          <header className={styles.bar}>
            <h3 id="dashboard-map-title">市内の指定避難所（模式）</h3>
            <div className={styles.legend} role="group" aria-label="地図の判定フィルター">
              <button type="button" aria-pressed={filter === "all"} onClick={() => chooseFilter("all")}>すべて</button>
              {KINDS.map((kind) => (
                <button type="button" key={kind} data-kind={kind} aria-pressed={filter === kind} onClick={() => chooseFilter(kind)}>
                  <i />{LABELS[kind]}
                </button>
              ))}
            </div>
          </header>
          <div className={styles.mapScroll} tabIndex={0} role="region" aria-label="指定避難所の地図">
            <div className={styles.map}>
              <MapBackground />
              {SHELTERS.map((item) => {
                const active = item.id === selected;
                const dimmed = filter !== "all" && item.judgment !== filter;
                const title = `${item.name}：${judgmentLabel(item.judgment)}`;
                return (
                  <button key={item.id} type="button" className={styles.pin} data-kind={item.judgment} data-dimmed={dimmed}
                    aria-label={title} aria-pressed={active} title={title}
                    style={{ left: `${item.map.x}%`, top: `${item.map.y}%` }}
                    onClick={() => { setSelected(item.id); if (dimmed) setFilter("all"); }}>
                    <i aria-hidden="true">{item.judgment === "unknown" ? "?" : item.judgment === "unusable" ? "×" : ""}</i>
                    {!dimmed && (active || item.id === INCIDENT.facilityId || item.judgment === "unusable") ? <span>{item.name}</span> : null}
                  </button>
                );
              })}
            </div>
          </div>
          <div className={styles.facility}>
            <div aria-live="polite">
              <div className={styles.facilityHeading}>
                <h4>{facility.name}</h4><span className={styles.tag} data-kind={facility.judgment}>{judgmentLabel(facility.judgment)}</span>
                <span>収容：<strong>{facility.capacity == null ? "—" : `${formatCapacity(facility.capacity)} 名`}</strong></span>
              </div>
              <div className={styles.equipment}>
                {EQUIPMENT.map(({ key, label }) => {
                  const value = facility.cells[key];
                  const kind = value === "記録" ? "usable" : value === "—" ? "unknown" : value === "期限切れ" ? "unusable" : "conditional";
                  return <span className={styles.tag} data-kind={kind} key={key}>{label} {value}</span>;
                })}
              </div>
              <p><strong>状況メモ：</strong>{facility.reason}</p>
            </div>
            <div className={styles.facilityActions}>
              {isIncident ? <button type="button" className={styles.alertButton} onClick={openIncident}>インシデントを確認</button> : null}
              <Link className={styles.button} href={`/console/facilities?view=shelter&facility=${facility.id}`}>施設詳細・点検記録を開く</Link>
            </div>
          </div>
        </section>
        <div className={styles.side}>
          <section className={styles.card}>
            <header className={styles.bar}><h3>システム連携</h3><span className={styles.connections}><strong>{connected}</strong> / {systems.length} 連携済</span></header>
            <div className={styles.integrations}>
              <progress aria-label="システム連携済みの割合" value={connected} max={systems.length} />
              {connected < systems.length ? <p className={styles.integrationNote}>{systems.length - connected} 系統が確認中・未連携</p> : null}
              <ul>
                {systems.map((system) => (
                  <li key={system.name} data-status={system.status}>
                    <span>{system.name}</span>
                    <span className={styles.tag} data-kind={system.status === "connected" ? "usable" : system.status === "checking" ? "conditional" : "unusable"}>
                      {INTEGRATION_STATUS[system.status]}
                    </span>
                  </li>
                ))}
              </ul>
              <Link className={styles.button} href="/console/integrations">システム連携設定を見る</Link>
            </div>
          </section>
          <section className={styles.card}>
            <header className={styles.bar}><h3>現在の要確認キュー</h3><span className={styles.tag} data-kind="conditional">計 {queueCount} 件</span></header>
            <div className={styles.queue}>
              {pendingCount > 0 ? <Link href="/console/review"><span><strong>画像確認：未入力 {pendingCount}件</strong>
                <small>{pendingImages.map((item) => `${item.facilityName}（${item.place}）`).join("・")}</small></span><b>確認へ →</b></Link> : null}
              {!confirmed ? <button type="button" onClick={openIncident}><span><strong>インシデント：対応中 1件</strong>
                <small>{INCIDENT.facilityName}（{INCIDENT.id}）</small></span><b>詳細へ →</b></button> : null}
              {!stamps.gym ? <Link href="/console/documents"><span><strong>書類：確認者未押印 1件</strong>
                <small>避難所開設の記録（下書き）</small></span><b>押印へ →</b></Link> : null}
              {queueCount === 0 ? <p>現在、要確認の項目はありません。</p> : null}
            </div>
          </section>
        </div>
      </div>
      <div className={styles.notice} role="status">{notice ? <span>{notice}</span> : null}</div>
      <dialog ref={dialog} className={styles.dialog} aria-labelledby="dashboard-dialog-title"
        onClick={(event) => { if (event.target === event.currentTarget) dialog.current?.close(); }}>
        <div>
          <header className={styles.dialogHeader}>
            <span className={styles.incidentId}>{INCIDENT.id}</span><h3 id="dashboard-dialog-title">インシデント詳細プレビュー</h3>
            <button type="button" aria-label="閉じる" onClick={() => dialog.current?.close()}>×</button>
          </header>
          <div className={styles.dialogBody}>
            <strong>{INCIDENT.facilityName}：{INCIDENT.headline}</strong>
            <div className={styles.dialogDetails}>
              <div><h4>検知された異常（監視カメラ）</h4><ul>{INCIDENT.frames.map((frame) => <li key={frame.id}>{frame.time} {frame.place}：{frame.label}（{frame.cameraId}）</li>)}</ul></div>
              <div><h4>平常時点検の未解消リスク</h4><ul>{[generatorRecord, exitRecord].map((record) => <li key={record.refId}>{record.text}（{record.refId}）</li>)}</ul></div>
            </div>
            <footer>
              <button type="button" className={styles.button} onClick={() => dialog.current?.close()}>閉じる</button>
              <Link className={styles.primary} href="/console/incident" onClick={() => dialog.current?.close()}>インシデント画面を開く</Link>
            </footer>
          </div>
        </div>
      </dialog>
    </section>
  );
}
