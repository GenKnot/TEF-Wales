"use client";

export default function Error({ reset }: { reset: () => void }) {
  return (
    <div style={{ minHeight: "100vh", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", fontFamily: "sans-serif" }}>
      <h1 style={{ fontSize: 48, fontWeight: 800, color: "#0b2e6b", marginBottom: 8 }}>Oops!</h1>
      <p style={{ color: "#6b7280", marginBottom: 24 }}>Something went wrong.</p>
      <button onClick={reset} style={{ padding: "10px 28px", borderRadius: 8, border: "none", background: "#0b2e6b", color: "white", fontWeight: 600, cursor: "pointer" }}>
        Try again
      </button>
    </div>
  );
}
