import Link from "next/link";

export default function NotFound() {
  return (
    <main id="main" tabIndex={-1} className="section utility-page">
      <div className="page-shell">
        <h1>Page not found</h1>
        <Link className="text-link" href="/">Back to home</Link>
      </div>
    </main>
  );
}
