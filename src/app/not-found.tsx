import Link from "next/link";

export default function NotFound() {
  return (
    <div style={{ minHeight: "100vh", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", fontFamily: "sans-serif" }}>
      <h1 style={{ fontSize: 80, fontWeight: 800, color: "#0b2e6b", marginBottom: 0, lineHeight: 1 }}>404</h1>
      <p style={{ color: "#6b7280", marginBottom: 24, marginTop: 12 }}>Page not found.</p>
      <Link href="/" style={{ padding: "10px 28px", borderRadius: 8, background: "#0b2e6b", color: "white", fontWeight: 600, textDecoration: "none" }}>
        Back to Home
      </Link>
    </div>
  );
}
