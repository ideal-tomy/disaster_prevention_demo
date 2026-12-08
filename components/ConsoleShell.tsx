"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { DEMO_CLOCK, DEMO_DATE } from "@/data/suirei";
import { useIncidentStatus } from "@/components/IncidentState";
import { useReview } from "@/components/ReviewState";

const NAV = [
  { href: "/console", label: "統合ダッシュボード" },
  { href: "/console/facilities", label: "施設一覧" },
  { href: "/console/incident", label: "インシデント", badge: "incident" as const },
  { href: "/console/review", label: "画像確認", badge: "review" as const },
  { href: "/console/documents", label: "書類" },
  { href: "/console/integrations", label: "システム連携" },
  { href: "/console/assistant", label: "AIアシスタント" }
];

function isCurrent(href: string, path: string) {
  return href === "/console" ? path === "/console" : path.startsWith(href);
}

export function ConsoleShell({ children }: { children: React.ReactNode }) {
  const path = usePathname();
  const documents = path === "/console/documents";
  const integrations = path === "/console/integrations";
  const { confirmed } = useIncidentStatus();
  const { pendingCount } = useReview();
  const [menuOpen, setMenuOpen] = useState(false);
  const menuButton = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    setMenuOpen(false);
  }, [path]);

  const countOf = (badge?: "incident" | "review") =>
    badge === "incident" ? Number(!confirmed) : badge === "review" ? pendingCount : 0;

  function closeMenu() {
    setMenuOpen(false);
    menuButton.current?.focus();
  }

  return (
    <div className="shell compactConsole" data-documents={documents || undefined}
      data-integrations={integrations || undefined}
      onKeyDown={(event) => { if (menuOpen && event.key === "Escape" && !event.defaultPrevented) closeMenu(); }}>
      <header className="topbar">
        <div className="topLeft">
          <button type="button" className="compactConsoleMenu" ref={menuButton}
            aria-label={menuOpen ? "メニューを閉じる" : "メニューを開く"}
            aria-expanded={menuOpen} aria-controls="compact-console-nav" onClick={() => setMenuOpen(!menuOpen)}>
            <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M4 6h16M4 12h16M4 18h16" />
            </svg>
          </button>
          <Link href="/" className="consoleBrand">
            <span className="brandMark" aria-hidden="true" />
            <div>
              <h1>防災施設コンソール</h1>
              <p className="deskOnly">翠嶺市｜施設点検・避難所の開設判定</p>
            </div>
          </Link>
        </div>
        <div className="topRight">
          <span className="dateLine deskOnly">デモの基準日時</span>
          <span className="clock">{DEMO_CLOCK}</span>
          <span className="dateLine deskOnly">{DEMO_DATE}</span>
          <span className="dateLine deskOnly">台風第14号接近</span>
          <Link
            href="/console/incident"
            className="pill pillWarn"
            title="台風第14号が接近しています。開設判定が「条件付き使用可」または「未確認」の施設があります。"
          >
            注意
          </Link>
          <Link href="/console/assistant" className="btn btnPrimary deskOnly">
            AIに質問
          </Link>
        </div>
      </header>
      <div className="bodyRow">
        <nav className="nav" id="compact-console-nav" data-open={menuOpen} aria-label="コンソール">
          {NAV.map((item) => {
            const current = isCurrent(item.href, path);
            const count = countOf(item.badge);
            return (
              <Link key={item.href} href={item.href} aria-current={current ? "page" : undefined}
                onClick={() => { if (menuOpen) closeMenu(); }}>
                <span>{item.label}</span>
                {count > 0 ? <span className="badge">{count}</span> : null}
              </Link>
            );
          })}
          <div className="navFoot">
            <strong>翠嶺市 防災危機管理課</strong>
            担当：高木（総務）
          </div>
        </nav>
        {menuOpen ? (
          <button type="button" className="compactConsoleMenuBackdrop" aria-label="メニューを閉じる" onClick={closeMenu} />
        ) : null}
        <main className="main">{children}</main>
      </div>
    </div>
  );
}
