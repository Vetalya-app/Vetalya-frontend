import Link from "next/link";

export default function NotFound() {
  return (
    <main className="login-page">
      <div className="login-card">
        <h1>Page not found</h1>
        <p>Check the address or return to the workspace.</p>
        <Link className="button primary" href="/dashboard">
          Back to workspace
        </Link>
      </div>
    </main>
  );
}
