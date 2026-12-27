/** Checks and formats a registration. No imports, so `npm test` can load it directly. */

export type Registration = {
  name: string;
  school: string;
  age: number;
  city: string;
  dob: string;
  guardian: string;
  email: string;
  motivation: string;
  impact: string;
  plans: string;
};

type Parsed = { ok: true; data: Registration } | { ok: false; message: string };

const EMAIL = /^[^\s@<>",;]+@[^\s@<>",;]+\.[^\s@<>",;]+$/;

/** One line, trimmed, never longer than the form allows. */
export function line(data: FormData, name: string, max: number) {
  const value = data.get(name);
  return typeof value === "string"
    ? value.replace(/[\p{Cc}\s]+/gu, " ").trim().slice(0, max)
    : "";
}

function isPastDate(value: string) {
  const time = Date.parse(`${value}T00:00:00Z`);
  return (
    /^\d{4}-\d{2}-\d{2}$/.test(value) &&
    !Number.isNaN(time) &&
    new Date(time).toISOString().startsWith(value) &&
    time <= Date.now()
  );
}

export function parseRegistration(form: FormData): Parsed {
  const fail = (message: string): Parsed => ({ ok: false, message });
  const data: Registration = {
    name: line(form, "fullName", 100),
    school: line(form, "school", 120),
    age: Number(line(form, "age", 3)),
    city: line(form, "city", 100),
    dob: line(form, "dob", 10),
    guardian: line(form, "guardian", 100),
    email: line(form, "email", 150),
    motivation: line(form, "motivation", 240),
    impact: line(form, "impact", 240),
    plans: line(form, "plans", 600),
  };

  if (!data.name || !data.city || !data.motivation || !data.impact || !data.plans)
    return fail("Please fill in every field marked with a star.");
  if (!Number.isInteger(data.age) || data.age < 1 || data.age > 120)
    return fail("Please enter an age between 1 and 120.");
  if (data.dob && !isPastDate(data.dob))
    return fail("Please check the date of birth, or leave it empty.");
  if (!EMAIL.test(data.email)) return fail("Please check the adult contact email.");
  if (data.age < 18 && !data.guardian)
    return fail("Please add a parent or guardian name for applicants under 18.");
  if (form.get("consent") !== "on")
    return fail("Please tick the consent box so we can use your answers.");
  return { ok: true, data };
}

export function registrationEmail(r: Registration) {
  return [
    "THE GREEN GANG: NEW REGISTRATION",
    "",
    `Name: ${r.name}`,
    `School / institution: ${r.school || "Not specified"}`,
    `Age: ${r.age}`,
    `City: ${r.city}`,
    `Date of birth: ${r.dob || "Not provided"}`,
    `Parent / guardian: ${r.guardian || "Not applicable"}`,
    `Adult email: ${r.email}`,
    "",
    `Why join: ${r.motivation}`,
    `Impact: ${r.impact}`,
    `Future plans: ${r.plans}`,
    "",
    "Consent to registration and follow-up: Yes",
    "Reply to this email to answer the adult contact.",
  ].join("\n");
}
