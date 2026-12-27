"use client";

// Replaces the whole page, so it carries its own styles.
export default function GlobalError({ retry }: { error: unknown; retry: () => void }) {
  return (
    <html lang="en">
      <body style={{ margin: 0, minHeight: "100vh", display: "grid", placeContent: "center", padding: 24, background: "#063f30", color: "#f8f0df", font: "400 1.1rem/1.6 system-ui, sans-serif" }}>
        <title>Something went wrong | The Green Gang</title>
        <h1 style={{ margin: 0, color: "#e6b965", fontWeight: 500 }}>Something went wrong.</h1>
        <p>Please try again in a moment.</p>
        <button type="button" onClick={() => retry()} style={{ justifySelf: "start", minHeight: 48, padding: "10px 28px", border: 0, borderRadius: 99, background: "#e6b965", color: "#042e23", font: "inherit", fontWeight: 600, cursor: "pointer" }}>
          Try again
        </button>
      </body>
    </html>
  );
}
