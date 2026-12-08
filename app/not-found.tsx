import Link from "next/link";

export default function NotFound() {
  return (
    <main className="notFound">
      <p>404</p>
      <h1>ページが見つかりません。</h1>
      <Link className="btn btnPrimary" href="/">入口ページに戻る</Link>
    </main>
  );
}
