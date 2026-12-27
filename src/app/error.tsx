"use client";

import Link from "next/link";
import { TEAM_EMAIL } from "@/lib/site";

export default function ErrorPage({ retry }: { error: unknown; retry: () => void }) {
  return (
    <section className="section section--tint">
      <div className="wrap">
        <h1>This page did not grow as planned.</h1>
        <p className="lead">
          Something went wrong on our side. Please try again. If it keeps
          happening, tell us at <a href={`mailto:${TEAM_EMAIL}`}>{TEAM_EMAIL}</a>.
        </p>
        <div className="actions">
          <button type="button" className="button" onClick={() => retry()}>Try again</button>
          <Link href="/" className="button button--ghost">Go to the home page</Link>
        </div>
      </div>
    </section>
  );
}
