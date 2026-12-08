"use client";

import { useRef, useState } from "react";
import Link from "next/link";
import { useIncidentStatus } from "@/components/IncidentState";
import { StillFrame } from "@/components/StillFrame";
import { FACILITY_DOCUMENTS, INCIDENT, judgmentLabel } from "@/data/suirei";
import styles from "./incident.module.css";

const { frames, actions } = INCIDENT;
const [generatorRecord, exitRecord] = FACILITY_DOCUMENTS.gym.evidences;
const records = [
  { ...generatorRecord, status: "期限切れ" },
  { ...exitRecord, status: "対応未完了" }
];
const actionLinks = ["連携状況", "画像確認", "画像確認", "代替施設"];
type Frame = (typeof frames)[number];

function FrameMeta({ frame }: { frame: Frame }) {
  return (
    <div className={styles.frameMeta}>
      <strong>{frame.time}（{frame.ago}）</strong>
      <span>カメラID：{frame.cameraId}</span>
      <span className={styles.tag} data-tone="blue">AIの検知内容：{frame.label}</span>
    </div>
  );
}

function FrameImage({ frame }: { frame: Frame }) {
  return <StillFrame key={frame.id} src={frame.file} fileName={frame.fileName} box={frame.box} label={frame.label} />;
}

function ZoomIcon() {
  return <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <circle cx="10" cy="10" r="6" /><path d="m15 15 5 5M10 7v6M7 10h6" />
  </svg>;
}

export default function IncidentPage() {
  const { confirmed, completed, toggleAction, toggleConfirmed } = useIncidentStatus();
  const [index, setIndex] = useState(0);
  const [recordsActive, setRecordsActive] = useState(false);
  const viewer = useRef<HTMLElement>(null);
  const recordSection = useRef<HTMLElement>(null);
  const dialog = useRef<HTMLDialogElement>(null);
  const frame = frames[index];
  const done = completed.filter(Boolean).length;
  const position = `${index + 1} / ${frames.length}`;

  function selectFrame(next: number, scroll = false) {
    setIndex(next);
    setRecordsActive(false);
    if (scroll) viewer.current?.scrollIntoView({ block: "nearest" });
  }

  function focusRecords() {
    setRecordsActive(true);
    recordSection.current?.focus({ preventScroll: true });
    recordSection.current?.scrollIntoView({ block: "nearest" });
  }

  function stepFrame(delta: number) {
    selectFrame((index + delta + frames.length) % frames.length);
  }

  return (
    <section className={styles.view}>
      <header className={styles.top}>
        <div className={styles.title}>
          <span className={styles.id}>{INCIDENT.id}</span>
          <h2>{INCIDENT.facilityName}：搬入口の車両・非常口前の備品・発電機の点検期限切れ</h2>
          <span className={styles.tag} data-tone="amber">
            開設判定：{judgmentLabel(INCIDENT.judgment)}
          </span>
          <span className={styles.tag} data-tone={confirmed ? "green" : undefined} aria-live="polite">
            {confirmed ? "確認済み" : "確認待ち"}
          </span>
          <span className={styles.tag} data-tone="purple" title={INCIDENT.confidenceNote}>関連付けの確度 {INCIDENT.confidence}%</span>
        </div>
        <div className={styles.topActions}>
          <span className={styles.topProgress}>推奨アクション：{actions.length}件中<strong>{done}件</strong>完了</span>
          <Link className={styles.button} href="/console/documents">開設記録の下書きを確認</Link>
          <button type="button" className={styles.confirm} aria-pressed={confirmed} onClick={toggleConfirmed}>
            {confirmed ? "確認を取り消す" : "確認済みにする"}
          </button>
        </div>
      </header>
      <div className={styles.layout}>
        <div className={styles.pane}>
          <section className={`${styles.card} ${styles.viewer}`} ref={viewer} aria-label="抽出静止画">
            <header className={styles.bar}>
              <FrameMeta frame={frame} />
              <button type="button" className={styles.button} onClick={() => dialog.current?.showModal()}><ZoomIcon />拡大</button>
            </header>
            <div className={styles.mainImage}>
              <FrameImage frame={frame} />
              <button type="button" aria-label={`${frame.place}の静止画を拡大`} onClick={() => dialog.current?.showModal()} />
            </div>
            <div className={styles.bar} aria-live="polite">
              <div className={styles.caption}><strong>{frame.caption}</strong><span>{frame.note}</span></div>
              <span className={styles.index}>{position}</span>
            </div>
            <div className={styles.thumbnails} role="group" aria-label="静止画を切り替える">
              {frames.map((item, i) => (
                <button type="button" key={item.id} aria-pressed={i === index} onClick={() => selectFrame(i)}>
                  <img src={item.file} alt="" />
                  <span><strong>{item.time}　{item.place}</strong><small>{item.label}</small></span>
                </button>
              ))}
            </div>
          </section>
          <section className={`${styles.card} ${styles.related}`} ref={recordSection} tabIndex={-1} data-highlight={recordsActive}
            aria-labelledby="incident-records-title">
            <header className={styles.bar}>
              <h3 id="incident-records-title">平常時の関連記録（{records.length}件）</h3>
              <span className={styles.muted}>総合体育館の未解消の課題</span>
            </header>
            <div className={styles.records}>
              {records.map((record) => (
                <div key={record.refId}>
                  <div><time>{record.date}</time><span>{record.text}</span></div>
                  <div><span className={styles.tag} data-tone={record.status === "期限切れ" ? "red" : "amber"}>{record.status}</span>
                    <span className={styles.tag}>{record.refId}</span></div>
                </div>
              ))}
            </div>
          </section>
        </div>
        <div className={styles.pane}>
          <section className={`${styles.card} ${styles.summary}`}>
            <h3>状況概要・開設条件</h3>
            <ul>
              <li>日中に開設する場合は、<b>搬入口の車両</b>と<b>非常口前の備品</b>を移動してください。</li>
              <li><strong>夜間の電源は未確認です。</strong> 非常用発電機の点検期限は2026/08/28で切れています。夜間に開設する場合は、代替施設を検討してください。</li>
            </ul>
          </section>
          <section className={styles.card}>
            <header className={styles.bar}>
              <h3>施設と関連記録の相関マップ</h3>
              <span className={styles.muted}>項目を選択すると、関連する静止画や点検記録を表示します。</span>
            </header>
            <div className={styles.graph}>
              <svg className={styles.connections} aria-hidden="true" viewBox="0 0 100 100" preserveAspectRatio="none">
                <path d="M19 18 50 50 81 18" stroke="#dc2626" />
                <path d="m50 50 31 32" stroke="#d97706" />
                <path d="m50 50-31 32" stroke="#2563eb" strokeDasharray="4 3" />
              </svg>
              <div className={styles.graphCenter}><strong>{INCIDENT.facilityName}</strong><small>関連付けの確度 {INCIDENT.confidence}%</small></div>
              {frames.map((item, i) => (
                <button key={item.id} type="button" data-node={item.id} data-tone={i === 1 ? "blue" : "red"}
                  aria-pressed={i === index && !recordsActive} onClick={() => selectFrame(i, true)}>
                  <strong>{item.place}</strong><small>{item.label}・{i === 1 ? "確認" : "対応が必要"}</small>
                </button>
              ))}
              <button type="button" data-node="records" data-tone="amber" aria-pressed={recordsActive} onClick={focusRecords}>
                <strong>平常時の点検記録</strong><small>発電機 期限切れ（K-G3）</small>
              </button>
            </div>
          </section>
          <section className={`${styles.card} ${styles.actionCard}`}>
            <header className={styles.actionHeader}>
              <div><h3>推奨アクション</h3><span className={styles.tag} aria-live="polite">{actions.length}件中{done}件完了</span></div>
              <progress aria-label="推奨アクションの進捗" value={done} max={actions.length} data-complete={done === actions.length} />
            </header>
            <ol className={styles.actions}>
              {actions.map((action, i) => (
                <li key={action.text} data-done={completed[i]}>
                  <label>
                    <input type="checkbox" checked={completed[i]} onChange={() => toggleAction(i)} />
                    <span>{action.text}</span>
                  </label>
                  <Link href={action.href} className="linkish">{actionLinks[i]}</Link>
                </li>
              ))}
            </ol>
          </section>
        </div>
      </div>
      <dialog className={styles.dialog} ref={dialog} aria-label="抽出静止画の拡大"
        onClick={(event) => { if (event.target === event.currentTarget) dialog.current?.close(); }}
        onKeyDown={(event) => {
          if (event.key === "ArrowLeft" || event.key === "ArrowRight") {
            event.preventDefault();
            stepFrame(event.key === "ArrowLeft" ? -1 : 1);
          }
        }}>
        <div className={styles.dialogBody}>
          <header className={styles.bar}>
            <FrameMeta frame={frame} />
            <button type="button" className={styles.close} aria-label="閉じる" onClick={() => dialog.current?.close()}>×</button>
          </header>
          <div className={styles.zoomImage}><FrameImage frame={frame} /></div>
          <footer className={styles.dialogFooter}>
            <div className={styles.caption} aria-live="polite"><strong>{frame.caption}</strong><span>{frame.note}</span></div>
            <div>
              <button type="button" className={styles.button} onClick={() => stepFrame(-1)}>← 前の画像</button>
              <span className={styles.index}>{position}</span>
              <button type="button" className={styles.button} onClick={() => stepFrame(1)}>次の画像 →</button>
            </div>
          </footer>
        </div>
      </dialog>
    </section>
  );
}
