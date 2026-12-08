"use client";

import { useEffect, useRef, useState } from "react";
import { useIntegrations } from "@/components/IntegrationState";
import { INTEGRATION_STATUS_LABELS, type Integration, type IntegrationStatus } from "@/data/suirei";
import styles from "./integrations.module.css";

const LABELS = { all: "すべて", ...INTEGRATION_STATUS_LABELS };
const STATUSES = ["connected", "checking", "unlinked"] as const;
const FILTERS = ["all", ...STATUSES] as const;

function Badge({ status }: { status: IntegrationStatus }) {
  return <span className={styles.badge} data-status={status}>{LABELS[status]}</span>;
}

export default function IntegrationsPage() {
  const { systems, lastCheck, syncAll, importSystem, connectSystem } = useIntegrations();
  const [filter, setFilter] = useState<(typeof FILTERS)[number]>("all");
  const [selected, setSelected] = useState("outer-wall");
  const [expanded, setExpanded] = useState<string | null>("outer-wall");
  const [notice, setNotice] = useState("");
  const detail = useRef<HTMLElement>(null);
  const counts = {
    all: systems.length,
    connected: systems.filter((system) => system.status === "connected").length,
    checking: systems.filter((system) => system.status === "checking").length,
    unlinked: systems.filter((system) => system.status === "unlinked").length
  };
  const visible = systems.filter((system) => filter === "all" || system.status === filter);
  const system = visible.find((row) => row.id === selected) ?? visible[0];

  useEffect(() => {
    if (!notice) return;
    const timer = window.setTimeout(() => setNotice(""), 4500);
    return () => window.clearTimeout(timer);
  }, [notice]);

  function selectSystem(id: string) {
    setSelected(id);
    if (window.matchMedia("(max-width: 1023px)").matches) {
      detail.current?.scrollIntoView({ block: "start" });
    }
  }

  function renderDetails(system: Integration) {
    return (
      <>
        <header className={styles.detailHeader}>
          <div><h3>{system.name}</h3><Badge status={system.status} /></div>
          <div><span>方式：{system.method}</span><small>最終同期：{system.lastSync}</small>
            {system.inspectionDue ? <small>点検期限：{system.inspectionDue}</small> : null}
            <small className={styles.mobileScope}>{system.scopeNote}</small></div>
        </header>
        <div className={styles.detailBody}>
          <div className={styles.issue} data-status={system.status}>
            <strong>{system.issueTitle}</strong><p>{system.issueDetail}</p>
          </div>
          <section className={styles.coverage} data-status={system.status}>
            <div><h4>データを取得できる施設の割合</h4>
              <span><strong>{system.covered}</strong> / {system.total} 施設（{Math.round(system.covered / system.total * 100)}%）</span></div>
            <progress aria-label="データを取得できる施設の割合" value={system.covered} max={system.total} />
          </section>
          <section>
            <h4>取得項目と取得状況</h4>
            <div className={styles.fieldTable}>
              <table><thead><tr><th scope="col">項目名</th><th scope="col">取得状態</th></tr></thead>
                <tbody>{system.fields.map((field) => (
                  <tr key={field.name}><td>{field.name}</td><td data-ok={field.ok}>{field.ok ? "✓" : "!"} {field.state}</td></tr>
                ))}</tbody>
              </table>
            </div>
          </section>
        </div>
        <footer className={styles.actions}>
          <div>
            <button type="button" onClick={() => {
              setNotice(system.status === "connected"
                ? `「${system.name}」の接続テストが完了しました。結果：成功（デモ）`
                : `「${system.name}」は手動取込または項目の確認が必要です（デモ）`);
            }}>接続テストを実行</button>
            <button type="button" onClick={() => {
              importSystem(system.id);
              setNotice(`「${system.name}」の手動取込をシミュレーションしました。`);
            }}>{system.status === "connected" ? "手動で再取込（デモ）" : "紙の記録・CSVを手動取込（デモ）"}</button>
          </div>
          {system.status !== "connected" ? (
            <button type="button" className={styles.mark} onClick={() => {
              connectSystem(system.id);
              setSelected(system.id);
              setFilter("all");
              setNotice(`「${system.name}」を接続済みに更新しました（デモ）`);
            }}>接続済みに変更（デモ）</button>
          ) : null}
        </footer>
      </>
    );
  }

  return (
    <section className={styles.view}>
      <header className={styles.heading}>
        <div><h2>システム連携</h2><p>システム連携済みの記録と、紙で管理している記録を確認できます。</p></div>
        <div>
          <span>最終確認日時（デモ）：<strong>{lastCheck}</strong></span>
          <button type="button" className={styles.primary} aria-label="接続済みの系統を再同期" onClick={() => {
            syncAll();
            setNotice("接続済み系統の再同期をシミュレーションしました");
          }}>
            <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M4 4v6h6m10 10v-6h-6M4 10a8 8 0 0 1 14-4m2 8a8 8 0 0 1-14 4" />
            </svg>
            <span className={styles.syncLabel}>接続済みの系統を再同期</span>
          </button>
        </div>
      </header>
      <section className={styles.summary} aria-label="連携状況のサマリー">
        <div className={styles.summaryDetails}>
          <div>
            <span>{counts.all}系統中<strong>{counts.connected}</strong>系統が接続済み</span>
            <div className={styles.segment} role="img"
              aria-label={`接続済み ${counts.connected}、確認中 ${counts.checking}、未接続 ${counts.unlinked}`}>
              {STATUSES.map((status) => <i key={status} data-status={status} style={{ width: `${counts[status] / counts.all * 100}%` }} />)}
            </div>
          </div>
          <p>{counts.connected < counts.all
            ? `残り${counts.all - counts.connected}系統の連携が完了すると、全施設のデータを同じ形式で出力できます。`
            : "全系統が接続済みです。"}</p>
        </div>
        <div className={styles.filters} role="group" aria-label="接続状態で絞り込み">
          {FILTERS.map((value) => (
            <button key={value} type="button" aria-pressed={value === filter} onClick={() => setFilter(value)}>
              {LABELS[value]} <span>{counts[value]}</span>
            </button>
          ))}
        </div>
      </section>
      <div className={styles.layout}>
        <div className={styles.tablePane} tabIndex={0} role="region" aria-label="連携系統一覧">
          <table className={styles.systems}>
            <thead><tr><th scope="col">系統名・連携方式</th><th scope="col">接続状態</th><th scope="col">取込状況・概要</th><th scope="col">対象範囲・最終同期</th></tr></thead>
            <tbody>
              {visible.map((row) => (
                <tr key={row.id} data-status={row.status} data-selected={system?.id === row.id}
                  onClick={(event) => {
                    if (event.target instanceof Element && event.target.closest("button")) return;
                    selectSystem(row.id);
                  }}>
                  <th scope="row"><button type="button" aria-pressed={system?.id === row.id}
                    aria-controls="integration-detail" onClick={() => selectSystem(row.id)}>{row.name}</button>
                    <small>{row.method}</small>
                  </th>
                  <td><Badge status={row.status} /></td>
                  <td>{row.note}</td>
                  <td><strong>{row.scopeNote}</strong><small>{row.lastSync}</small>
                    {row.inspectionDue ? <small>点検期限：{row.inspectionDue}</small> : null}</td>
                </tr>
              ))}
              {!visible.length ? <tr><td className={styles.empty} colSpan={4}>条件に一致する系統はありません。</td></tr> : null}
            </tbody>
          </table>
        </div>
        <aside className={styles.detailPane} ref={detail} id="integration-detail" aria-label="選択中の連携系統の詳細">
          {system ? (
            renderDetails(system)
          ) : <p className={styles.empty}>表示する連携系統がありません。</p>}
        </aside>
      </div>
      <div className={styles.mobileCards} aria-label="連携系統一覧">
        {visible.map((row) => {
          const isOpen = row.id === expanded;
          return (
            <article key={row.id} className={styles.mobileCard} data-status={row.status}>
              <button type="button" className={styles.cardToggle} aria-expanded={isOpen}
                aria-controls={"integration-mobile-" + row.id} onClick={() => setExpanded(isOpen ? null : row.id)}>
                <strong>{row.name}</strong>
                <span><Badge status={row.status} /><span aria-hidden="true">{isOpen ? "−" : "+"}</span></span>
                <small>{row.method} ・ {row.note}</small>
              </button>
              <div id={"integration-mobile-" + row.id} hidden={!isOpen}>
                {isOpen ? renderDetails(row) : null}
              </div>
            </article>
          );
        })}
        {!visible.length ? <p className={styles.empty}>条件に一致する系統はありません。</p> : null}
      </div>
      <div className={styles.notice} role="status">{notice ? <span>{notice}</span> : null}</div>
    </section>
  );
}
