"use client";

import Link from "next/link";
import { useRef, useState, type FormEvent } from "react";
import { register } from "@/app/join/actions";
import { SITE_URL, TEAM_EMAIL } from "@/lib/site";

function compose(form: HTMLFormElement) {
  const d = new FormData(form);
  const get = (name: string, fallback = "") =>
    String(d.get(name) ?? "").trim() || fallback;
  return [
    "THE GREEN GANG: REGISTRATION",
    "An initiative by CURLY GURLY",
    "",
    `Name: ${get("fullName")}`,
    `School / institution: ${get("school", "Not specified")}`,
    `Age: ${get("age")}`,
    `City: ${get("city")}`,
    `Date of birth: ${get("dob", "Not provided")}`,
    `Parent / guardian: ${get("guardian", "Not applicable")}`,
    `Adult email: ${get("email")}`,
    "",
    `Why join: ${get("motivation")}`,
    `Impact: ${get("impact")}`,
    `Future plans: ${get("plans")}`,
    "",
    "Consent to registration and follow-up: Yes",
  ].join("\r\n");
}

// The page gets shorter once the form goes, so bring the message back into view.
function reveal(el: HTMLElement | null) {
  el?.focus({ preventScroll: true });
  el?.scrollIntoView({ block: "center" });
}

export function RegistrationForm() {
  const form = useRef<HTMLFormElement>(null);
  // Same id on every retry, so the server can spot a repeat.
  const submissionId = useRef("");
  const [minor, setMinor] = useState(false);
  const [sending, setSending] = useState(false);
  const [done, setDone] = useState(false);
  const [error, setError] = useState("");
  const [status, setStatus] = useState("");
  const [manualCopy, setManualCopy] = useState("");

  // Submitted by hand rather than through `action`, so answers stay in the form if sending fails.
  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (sending) return;
    setSending(true);
    setError("");
    setStatus("");
    try {
      const data = new FormData(e.currentTarget);
      submissionId.current ||= Array.from(crypto.getRandomValues(new Uint8Array(16)), (b) => b.toString(16).padStart(2, "0")).join("");
      data.set("submissionId", submissionId.current);
      const result = await register(data);
      if (result.ok) setDone(true);
      else setError(result.message);
    } catch {
      setError("We could not reach the server. Check your connection and try again.");
    } finally {
      setSending(false);
    }
  }

  async function onCopy() {
    if (!form.current?.reportValidity()) return;
    const text = compose(form.current);
    try {
      await navigator.clipboard.writeText(text);
      setManualCopy("");
      setStatus("Responses copied.");
    } catch {
      setManualCopy(text);
      setStatus("Copy your responses from the box below.");
    }
  }

  if (done) {
    return (
      <div className="thanks" role="status" tabIndex={-1} ref={reveal}>
        <h2>Thank you. Welcome to the Green Gang.</h2>
        <p>
          Your registration has reached the team. They will reply to the adult
          contact email you gave.
        </p>
        <p>While you wait, weigh today’s leftovers. That is step one.</p>
      </div>
    );
  }

  return (
    // method="post" keeps answers out of the web address if the form is sent before the page has loaded.
    <form ref={form} className="form" method="post" onSubmit={onSubmit}>
      <noscript>
        <p>This form needs JavaScript. You can also write to us at {TEAM_EMAIL}.</p>
      </noscript>
      <label className="f-half">
        Full name *
        <input name="fullName" required maxLength={100} autoComplete="name" />
      </label>
      <label className="f-half">
        School / institution
        <input name="school" maxLength={120} autoComplete="organization" />
      </label>
      <label className="f-quarter">
        Age *
        <input
          name="age"
          type="number"
          min={1}
          max={120}
          required
          inputMode="numeric"
          onChange={(e) => {
            const age = Number(e.target.value);
            setMinor(age > 0 && age < 18);
          }}
        />
      </label>
      <label className="f-quarter">
        City *
        <input name="city" required maxLength={100} autoComplete="address-level2" />
      </label>
      <label className="f-half">
        Date of birth (optional)
        <input
          name="dob"
          type="date"
          autoComplete="bday"
          onFocus={(e) => {
            e.target.max = new Date().toISOString().slice(0, 10);
          }}
        />
      </label>
      <label className="f-half">
        Parent / guardian name {minor ? "*" : "(if under 18)"}
        <input name="guardian" maxLength={100} required={minor} />
      </label>
      <label className="f-half">
        Adult contact email *
        <input name="email" type="email" required maxLength={150} autoComplete="email" />
      </label>
      <label>
        Why do you want to join the Green Gang?&nbsp;*
        <textarea name="motivation" required maxLength={240} rows={2} />
      </label>
      <label>
        What impact do you want to make?&nbsp;*
        <textarea name="impact" required maxLength={240} rows={2} />
      </label>
      <label>
        Your future plans for the Green Gang&nbsp;*
        <textarea name="plans" required maxLength={600} rows={2} />
      </label>
      <div className="hp" aria-hidden="true">
        <label>
          Website
          <input name="website" tabIndex={-1} autoComplete="off" />
        </label>
      </div>
      <label className="consent">
        <input type="checkbox" name="consent" required />
        <span>
          I agree that my answers will be emailed to the Green Gang team at{" "}
          {TEAM_EMAIL} for registration and follow-up. If the applicant is under
          18, I am their parent or guardian and consent for them. I have read the{" "}
          <Link href="/privacy">privacy page</Link>.
        </span>
      </label>
      <div className="form__actions">
        <button className="button" type="submit" disabled={sending}>
          {sending ? "Sending…" : "Send registration"}
        </button>
        <button className="button button--ghost" type="button" onClick={onCopy}>Copy responses</button>
        <span className="form__site">{SITE_URL.replace(/^https?:\/\//, "")}</span>
      </div>
      {error && <p className="form__error" role="alert">{error}</p>}
      <p className="form__status" role="status">{status}</p>
      {manualCopy && (
        <label>
          Your responses
          <textarea readOnly rows={10} value={manualCopy} onFocus={(e) => e.target.select()} />
        </label>
      )}
      <p className="small">
        Your answers are emailed to the team and are not stored on this website.
        You can ask us to delete them at any time.
        Do not enter a child’s personal contact details.
      </p>
    </form>
  );
}
