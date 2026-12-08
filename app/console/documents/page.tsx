"use client";

import { useRef, useState } from "react";
import { useReview } from "@/components/ReviewState";
import { useDocumentStamps } from "@/components/DocumentStampState";
import { DEMO_DATE, DEMO_NOW, FACILITIES, FACILITY_DOCUMENTS, formatCapacity, judgmentLabel } from "@/data/suirei";
import styles from "./documents.module.css";

const VIEWS = [
  ["both", "両方を表示"],
  ["opening", "開設記録のみ"],
  ["inspection", "点検記録簿のみ"]
] as const;
const FACILITY_KEYS = ["gym", "north", "east"] as const;
type View = (typeof VIEWS)[number][0];
type Sheet = Exclude<View, "both">;
type FacilityKey = (typeof FACILITY_KEYS)[number];
type DocumentData = (typeof FACILITY_DOCUMENTS)[FacilityKey];
const FACILITY_NAMES = FACILITY_KEYS.map((key) => FACILITIES.find((item) => item.id === FACILITY_DOCUMENTS[key].facilityId)!);
const STAMP_DATE = DEMO_DATE.slice(2).split("/").map(Number).join(".");
const CONDITIONS = ["CAM-総合-E01", "K-F4", "K-G3"];
const SHEET_TITLES = { opening: "避難所開設記録（下書き）", inspection: "施設点検記録簿（抜粋）" };

function Icon({ name }: { name: "opening" | "inspection" | "download" | "print" }) {
  const paths = {
    opening: "M7 3h7l5 5v13H5V3h2zm7 0v5h5M8 12h8m-8 4h8",
    inspection: "M8 5H5v16h14V5h-3M8 3h8v4H8zm0 11 2 2 5-5",
    download: "M7 3h7l5 5v13H5V3h2zm7 0v5h5m-7 2v7m-3-3 3 3 3-3",
    print: "M6 8V3h12v5M6 17H3V8h18v9h-3M6 14h12v7H6z"
  };
  return <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinejoin="round"><path d={paths[name]} /></svg>;
}

function downloadLedger(name: string, record: DocumentData) {
  const rows = [
    ["対象施設", "最終記録日", "記録者", "設備項目", "点検状態", "記録内容・特記事項", "参照ID"],
    ...record.inspections.map((row) => [name, record.lastRecordDate, record.recorder, row.item, row.statusLabel, row.note, row.refId])
  ];
  const text = rows.map((row) => row.map((value) => `"${value.replaceAll('"', '""')}"`).join(",")).join("\r\n");
  const url = URL.createObjectURL(new Blob(["\uFEFF", text], { type: "text/csv;charset=utf-8" }));
  const link = document.createElement("a");
  link.href = url;
  link.download = `${name}_施設点検記録簿.csv`;
  link.click();
  window.setTimeout(() => URL.revokeObjectURL(url), 1000);
}

function SheetHeader({ kind, onPrint, onCsv }: { kind: Sheet; onPrint: () => void; onCsv?: () => void }) {
  return (
    <header className={styles.sheetHeader}>
      <div>
        <Icon name={kind} />
        <h3>{SHEET_TITLES[kind]}</h3>
        {kind === "opening" ? <span className={styles.tag}>下書き</span> : null}
      </div>
      <div className={styles.sheetActions}>
        {onCsv ? <button type="button" onClick={onCsv}>CSV出力</button> : null}
        <button type="button" onClick={onPrint} title="印刷画面で「PDFに保存」を選択してください。"><Icon name="download" />PDFに保存</button>
        <button type="button" onClick={onPrint}><Icon name="print" />印刷</button>
      </div>
    </header>
  );
}

export default function DocumentsPage() {
  const { confirmer } = useReview();
  const { stamps, toggleStamp } = useDocumentStamps();
  const [facilityKey, setFacilityKey] = useState<FacilityKey>("gym");
  const [view, setView] = useState<View>("both");
  const [selectedRef, setSelectedRef] = useState("");
  const [hoverRef, setHoverRef] = useState("");
  const root = useRef<HTMLElement>(null);
  const exportMenu = useRef<HTMLDetailsElement>(null);
  const mobileSheet = view === "inspection" ? "inspection" : "opening";
  const record = FACILITY_DOCUMENTS[facilityKey];
  const facility = FACILITY_NAMES[FACILITY_KEYS.indexOf(facilityKey)];
  const stamped = stamps[facilityKey];
  const activeRef = hoverRef || selectedRef;
  const checked = record.inspections.filter((row) => row.status !== "none").length;
  const alerts = record.inspections.filter((row) => row.status === "action" || row.status === "expired").length;

  const selectReference = (refId: string) => {
    setSelectedRef((current) => current === refId ? "" : refId);
  };
  const print = (kind: Sheet) => {
    const section = root.current;
    if (!section) return;
    section.dataset.print = kind;
    try {
      window.print();
    } finally {
      delete section.dataset.print;
    }
  };

  return (
    <section className={styles.view} ref={root}>
      <div className={styles.toolbar}>
        <div className={styles.heading}>
          <h2>書類</h2>
          <p>同じ記録から、避難所開設記録の下書きと施設点検記録簿を作成します。</p>
        </div>
        <div className={styles.controls}>
          <label className={styles.facilitySelect}>
            対象施設
            <select value={facilityKey} onChange={(event) => {
              setFacilityKey(event.target.value as FacilityKey);
              setSelectedRef("");
              setHoverRef("");
            }}>
              {FACILITY_KEYS.map((key, index) => <option key={key} value={key}>{FACILITY_NAMES[index].name}</option>)}
            </select>
          </label>
          <div className={`seg ${styles.segment}`} role="group" aria-label="帳票表示の切替">
            {VIEWS.map(([value, label]) => (
              <button key={value} type="button" aria-pressed={view === value} onClick={() => setView(value)}>{label}</button>
            ))}
          </div>
          <button type="button" className={styles.stampButton} aria-pressed={stamped} onClick={() => toggleStamp(facilityKey)}>
            <span aria-hidden="true">印</span>{stamped ? "確認押印済み（高木）" : "高木（総務）として確認押印"}
          </button>
        </div>
        <details ref={exportMenu} className={styles.mobileExport} onKeyDown={(event) => {
          if (event.key === "Escape" && event.currentTarget.open) {
            event.currentTarget.open = false;
            event.currentTarget.querySelector("summary")?.focus();
          }
        }}>
          <summary aria-label="帳票の出力メニュー">…</summary>
          <div>
            {mobileSheet === "inspection" ? <button type="button" onClick={() => {
              if (exportMenu.current) exportMenu.current.open = false;
              downloadLedger(facility.name, record);
            }}>CSV出力</button> : null}
            {["PDFに保存", "印刷"].map((label) => (
              <button key={label} type="button" onClick={() => {
                if (exportMenu.current) exportMenu.current.open = false;
                print(mobileSheet);
              }}>{label}</button>
            ))}
          </div>
        </details>
        <div className={`seg ${styles.mobileTabs}`} role="group" aria-label="帳票表示の切替">
          <button type="button" aria-pressed={mobileSheet === "opening"} onClick={() => setView("opening")}>開設記録</button>
          <button type="button" aria-pressed={mobileSheet === "inspection"} onClick={() => setView("inspection")}>点検記録簿</button>
        </div>
      </div>
      <div className={styles.scroll}>
        <div className={styles.grid} data-mode={view}>
          <article className={styles.sheet} data-kind="opening" hidden={view === "inspection"}>
            <SheetHeader kind="opening" onPrint={() => print("opening")} />
            <div className={styles.sheetBody}>
              <div className={styles.documentHead}>
                <div>
                  <span>翠嶺市 防災危機管理課</span>
                  <h4>{facility.name}</h4>
                  <div>収容定員：<strong>{facility.capacity == null ? "—" : `${formatCapacity(facility.capacity)}名（台帳）`}</strong></div>
                </div>
                <div className={styles.documentMeta}>
                  <div>作成日時：<strong>{DEMO_NOW}</strong></div>
                  <div>文書区分：<strong>災害時開設検討</strong></div>
                </div>
              </div>
              <div className={styles.verdict} data-verdict={record.verdictType}>
                <strong>開設判定：{judgmentLabel(facility.judgment)}</strong>
                <h4>{record.conditionsTitle}</h4>
                <ul>
                  {record.conditions.map((condition, index) => (
                    <li key={condition} data-lit={facilityKey === "gym" && activeRef === CONDITIONS[index]}>
                      <span aria-hidden="true">□</span>{condition}
                    </li>
                  ))}
                </ul>
              </div>
              <div>
                <div className={styles.sectionTitle}>
                  <h4>開設判定の根拠（自動で関連付け）</h4><span>計 {record.evidences.length} 件</span>
                </div>
                <ol className={styles.evidence}>
                  {record.evidences.map((item) => (
                    <li key={item.refId}>
                      <button type="button" data-lit={activeRef === item.refId} aria-pressed={selectedRef === item.refId}
                        onMouseEnter={() => setHoverRef(item.refId)} onMouseLeave={() => setHoverRef("")}
                        onClick={() => selectReference(item.refId)}>
                        <span>{item.no}.</span><time>{item.date}</time><span className={styles.tag} data-type={item.type}>{item.type}</span>
                        <span>{item.text}</span><strong className={styles.tag}>{item.refId}</strong>
                      </button>
                    </li>
                  ))}
                </ol>
              </div>
              <div>
                <h4 className={styles.approvalTitle}>確認・決裁欄</h4>
                <div className={styles.approval}>
                  <div><strong>起案（自動作成）</strong><div><span className={styles.tag}>起案済み</span><time>{DEMO_NOW}</time></div></div>
                  <button type="button" aria-pressed={stamped} onClick={() => toggleStamp(facilityKey)}>
                    <strong>確認者（総務）</strong>
                    <span className={styles.stampCell}>
                      {stamped ? <><span className={styles.seal}>高木<small>{STAMP_DATE}</small></span><small>確認押印を取り消す</small></>
                        : <><span className={styles.tag} data-type="点検記録">確認押印する</span><small>確認押印待ち</small></>}
                    </span>
                  </button>
                  <div><strong>決裁（本部長）</strong><div>未決裁<small>確認押印後に回付</small></div></div>
                </div>
              </div>
              <div className={styles.note}>
                {facilityKey === "gym" ? <div>画像確認の担当者：{confirmer}</div> : null}
                <div>※ この帳票はデモデータを使用しています。実際の開設は、本部長の決裁後に確定します。</div>
              </div>
            </div>
          </article>
          <article className={styles.sheet} data-kind="inspection" hidden={view === "opening"}>
            <SheetHeader kind="inspection" onPrint={() => print("inspection")} onCsv={() => downloadLedger(facility.name, record)} />
            <div className={styles.sheetBody}>
              <dl className={styles.ledgerMeta}>
                <div><dt>対象施設</dt><dd>{facility.name}</dd></div>
                <div><dt>最終記録日</dt><dd>{record.lastRecordDate}</dd></div>
                <div><dt>記録者</dt><dd>{record.recorder}</dd></div>
              </dl>
              <div className={styles.tableWrap} tabIndex={0} role="region" aria-label="設備別点検記録">
                <table className={styles.table} role="table">
                  <thead role="rowgroup"><tr role="row"><th scope="col" role="columnheader">設備項目</th><th scope="col" role="columnheader">点検状態</th><th scope="col" role="columnheader">記録内容・特記事項</th><th scope="col" role="columnheader">参照ID</th></tr></thead>
                  <tbody role="rowgroup">
                    {record.inspections.map((row) => {
                      const linked = record.evidences.some((item) => item.refId === row.refId);
                      return (
                        <tr key={row.item} role="row" data-danger={row.status === "action" || row.status === "expired"}
                          data-lit={activeRef === row.refId}
                          onMouseEnter={() => { if (linked) setHoverRef(row.refId); }} onMouseLeave={() => setHoverRef("")}>
                          <th scope="row" role="rowheader">{row.item}</th>
                          <td role="cell"><span className={styles.tag} data-status={row.status}>{row.statusLabel}</span></td>
                          <td role="cell">{row.note}</td>
                          <td role="cell">{linked ? (
                            <button type="button" className={styles.tag} aria-label={`参照ID ${row.refId} の関連記録を強調`}
                              aria-pressed={selectedRef === row.refId} onClick={() => selectReference(row.refId)}>{row.refId}</button>
                          ) : row.refId === "—" ? "—" : <span className={styles.tag}>{row.refId}</span>}</td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
              <div className={styles.summary}>
                <span>記録あり：<strong>{checked}/{record.inspections.length}</strong> 項目</span>
                <strong data-alert={alerts > 0}>対応が必要・期限切れ：{alerts} 件</strong>
                <span>記録なし：<strong>{record.inspections.length - checked}</strong> 件</span>
                <small>台帳と同期済み</small>
              </div>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}
