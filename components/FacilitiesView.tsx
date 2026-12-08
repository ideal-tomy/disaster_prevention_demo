"use client";

import { Fragment, useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { StatusPill } from "@/components/StatusPill";
import {
  FACILITIES,
  EQUIPMENT_COLUMNS,
  INCIDENT,
  checkCellLabel,
  dueLabel,
  judgmentLabel,
  type Facility,
  type Judgment
} from "@/data/suirei";

type View = "daily" | "shelter";
type StatusFilter = Judgment | "";
type DueFilter = "overdue" | "thisMonth" | "none" | "";

const STATUS_CHIPS: Judgment[] = ["usable", "conditional", "unusable", "unknown"];
const DUE_CHIPS = ["overdue", "thisMonth", "none"] as const;

function Mark({ facility, view }: { facility: Facility; view: View }) {
  const kind = view === "daily" ? facility.due : facility.judgment;
  if (kind === "none" || kind === "unknown") return <span className="mark markDashed" />;
  const color =
    kind === "usable" || kind === "recorded"
      ? "var(--ok)"
      : kind === "unusable" || kind === "overdue"
        ? "var(--stop)"
        : "var(--warn)";
  return <span className="mark" style={{ background: color }} />;
}

function facilitiesHref(opts: {
  view: View;
  facility?: string;
  status?: StatusFilter;
  due?: DueFilter;
  q?: string;
}) {
  const params = new URLSearchParams();
  params.set("view", opts.view);
  if (opts.facility) params.set("facility", opts.facility);
  if (opts.view === "shelter" && opts.status) params.set("status", opts.status);
  if (opts.view === "daily" && opts.due) params.set("due", opts.due);
  if (opts.q) params.set("q", opts.q);
  return `/console/facilities?${params.toString()}`;
}

export function FacilitiesView({
  view,
  facilityId,
  status = "",
  due = "",
  q = ""
}: {
  view: View;
  facilityId?: string;
  status?: StatusFilter;
  due?: DueFilter;
  q?: string;
}) {
  const router = useRouter();
  const [open, setOpen] = useState<Facility | null>(null);
  const [draft, setDraft] = useState(q);

  useEffect(() => {
    setDraft(q);
  }, [q]);

  const query = draft.trim().toLowerCase();
  const rows = FACILITIES.filter((facility) => {
    if (query && !facility.name.toLowerCase().includes(query) &&
      !(facility.id === "F01" && INCIDENT.id.toLowerCase().includes(query))) return false;
    if (view === "shelter" && status && facility.judgment !== status) return false;
    if (view === "daily" && due && facility.due !== due) return false;
    return true;
  });
  const chips = view === "daily"
    ? DUE_CHIPS.map((kind) => ({
        label: dueLabel(kind),
        count: FACILITIES.filter((facility) => facility.due === kind).length,
        active: due === kind,
        select: () => push({ due: kind, facility: null })
      }))
    : STATUS_CHIPS.map((kind) => ({
        label: judgmentLabel(kind),
        count: FACILITIES.filter((facility) => facility.judgment === kind).length,
        active: status === kind,
        select: () => push({ status: kind, facility: null })
      }));

  useEffect(() => {
    if (!facilityId) {
      setOpen(null);
      return;
    }
    setOpen(FACILITIES.find((facility) => facility.id === facilityId) ?? null);
  }, [facilityId]);

  const push = (next: {
    view?: View;
    facility?: string | null;
    status?: StatusFilter | null;
    due?: DueFilter | null;
    q?: string | null;
  }) => {
    const nextView = next.view ?? view;
    router.push(
      facilitiesHref({
        view: nextView,
        facility: next.facility === null ? undefined : (next.facility ?? facilityId),
        status: nextView === "shelter" ? (next.status === null ? "" : (next.status ?? status)) : "",
        due: nextView === "daily" ? (next.due === null ? "" : (next.due ?? due)) : "",
        q: next.q === null ? "" : (next.q ?? draft.trim())
      })
    );
  };

  const go = (next: View) => {
    push({ view: next, status: null, due: null });
  };

  const close = () => {
    setOpen(null);
    push({ facility: null });
  };

  const clearFilters = () => {
    setDraft("");
    push({ facility: null, status: null, due: null, q: null });
  };

  const applySearch = () => {
    push({ q: draft.trim() || null, facility: null });
  };

  return (
    <section className="facilitiesView">
      <div className="facilitiesHeading">
        <h2>施設一覧</h2>
        <p>平常時は点検期限を、災害時は避難所の開設判定を確認できます。</p>
        <span aria-live="polite">表示：<strong>{rows.length}</strong>/{FACILITIES.length}施設</span>
      </div>
      <div className="facilitiesToolbar">
        <div className="seg" role="group" aria-label="表示の切替">
          <button type="button" aria-pressed={view === "daily"} onClick={() => go("daily")}>
            平常時
          </button>
          <button type="button" aria-pressed={view === "shelter"} onClick={() => go("shelter")}>
            災害時
          </button>
        </div>
        <form
          className="facilitiesSearch"
          onSubmit={(event) => {
            event.preventDefault();
            applySearch();
          }}
        >
          <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <circle cx="10" cy="10" r="6" />
            <path d="m15 15 5 5" />
          </svg>
          <input
            type="text"
            value={draft}
            placeholder="施設名で検索"
            aria-label="施設名で検索"
            onChange={(event) => setDraft(event.target.value)}
          />
          {draft ? (
            <button type="button" aria-label="検索語をクリア" onClick={() => {
              setDraft("");
              push({ q: null, facility: null });
            }}>×</button>
          ) : null}
        </form>
        <div className="chips" role="group" aria-label={view === "daily" ? "点検期限で絞り込み" : "開設判定で絞り込み"}>
          <button type="button" className="chip" aria-pressed={!(view === "daily" ? due : status)}
            onClick={() => push({ status: null, due: null, facility: null })}>すべて</button>
          {chips.map(({ label, count, active, select }) => (
            <button key={label} type="button" className="chip" aria-pressed={active} onClick={select}>
              {label} ({count})
            </button>
          ))}
        </div>
        <span className="facilitiesOrder">表示順：市の施設を先に表示</span>
      </div>
      <div className="tableWrap">
          <table className={view === "daily" ? "fac facilitiesDaily" : "fac facilitiesShelter"}>
            <thead>
              <tr>
                <th>施設</th>
                {view === "daily" ? (
                  <>
                    {EQUIPMENT_COLUMNS.map(({ key, label }) => <th key={key}>{label}</th>)}
                    <th>点検期限</th>
                  </>
                ) : (
                  <>
                    <th>開設判定</th>
                    <th>収容定員</th>
                    <th>主な課題・開設条件</th>
                  </>
                )}
              </tr>
            </thead>
            <tbody>
              {rows.map((facility) => (
                <tr
                  key={facility.id}
                  className={[
                    (view === "daily" ? facility.due === "overdue" : facility.judgment === "unusable") ? "priorityRow" : "",
                    open?.id === facility.id ? "current" : ""
                  ]
                    .filter(Boolean)
                    .join(" ") || undefined}
                  onClick={(event) => {
                    if (event.target instanceof Element && event.target.closest("a")) return;
                    if (facility.id === "F01") router.push("/console/incident");
                    else push({ facility: facility.id });
                  }}
                >
                  <td>
                    <div className="facilitiesName">
                      <Mark facility={facility} view={view} />
                      <Link href={facility.id === "F01" ? "/console/incident" : facilitiesHref({
                        view, facility: facility.id, status, due, q: draft.trim()
                      })}>{facility.name}</Link>
                      {facility.id === "F01" ? (
                        <span className="incHint">関連インシデント {INCIDENT.id}</span>
                      ) : null}
                    </div>
                  </td>
                  {view === "daily" ? (
                    <>
                      {EQUIPMENT_COLUMNS.map(({ key }) => {
                        const value = facility.cells[key];
                        return (
                          <td key={key}>
                            {value === "記録" ? (
                              <svg className="checkRecorded" role="img" aria-label="記録あり" viewBox="0 0 24 24"
                                fill="none" stroke="currentColor" strokeWidth="2.5">
                                <title>記録あり</title>
                                <path d="m5 13 4 4L19 7" strokeLinecap="round" strokeLinejoin="round" />
                              </svg>
                            ) : (
                              <span className="checkResult" data-value={value}>{checkCellLabel(value)}</span>
                            )}
                          </td>
                        );
                      })}
                      <td className="fadeCell">
                        <StatusPill kind={facility.due} />
                      </td>
                    </>
                  ) : (
                    <>
                      <td className="fadeCell">
                        <StatusPill kind={facility.judgment} />
                      </td>
                      <td className="fadeCell num">
                        {facility.judgment === "unknown" || facility.capacity == null ? "—" : (
                          <>{facility.capacity.toLocaleString("ja-JP")}<small>名</small></>
                        )}
                      </td>
                      <td className="facilitiesReason" title={facility.reason}>{facility.reason}</td>
                    </>
                  )}
                </tr>
              ))}
            </tbody>
          </table>
        {rows.length === 0 ? (
          <div className="facilitiesEmpty">
            <p>条件に一致する施設はありません。</p>
            <button type="button" onClick={clearFilters}>絞り込みを解除</button>
          </div>
        ) : null}
      </div>
      {open ? (
        <>
          <button type="button" className="drawerBackdrop" aria-label="閉じる" onClick={close} />
          <aside className="drawer" role="dialog" aria-label={open.name}>
            <button type="button" className="btn btnGhost" onClick={close}>
              閉じる
            </button>
            <h3>{open.name}</h3>
            <p style={{ color: "var(--muted)", marginTop: 0 }}>{open.kind}</p>
            <StatusPill kind={open.judgment} />
            <div className="kv">
              {EQUIPMENT_COLUMNS.map(({ key, label }) => (
                <Fragment key={key}>
                  <span>{label}</span><div>{checkCellLabel(open.cells[key])}</div>
                </Fragment>
              ))}
              <span>記録</span>
              <div>{open.record}</div>
            </div>
          </aside>
        </>
      ) : null}
    </section>
  );
}
