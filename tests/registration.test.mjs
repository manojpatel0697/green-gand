import assert from "node:assert/strict";
import test from "node:test";
import { allow, delivered } from "../src/lib/limits.ts";
import { parseRegistration, registrationEmail } from "../src/lib/registration.ts";

const valid = {
  fullName: "Asha", age: "14", city: "Bengaluru", guardian: "A Parent", email: "parent@example.com",
  motivation: "ಹಸಿರೇ ಉಸಿರು", impact: "Less waste", plans: "Grow", consent: "on",
};
const parse = (changes = {}) => {
  const form = new FormData();
  for (const [k, v] of Object.entries({ ...valid, ...changes })) if (v !== null) form.set(k, v);
  return parseRegistration(form);
};

test("accepts a complete registration", () => assert.equal(parse().ok, true));

for (const [name, changes] of Object.entries({
  "missing name": { fullName: "  " },
  "age zero": { age: "0" },
  "age as text": { age: "abc" },
  "decimal age": { age: "1.5" },
  "bad email": { email: "nobody" },
  "two email addresses": { email: "a@b.com,c@d.com" },
  "child without guardian": { guardian: "" },
  "no consent": { consent: null },
  "impossible date of birth": { dob: "2010-02-31" },
  "future date of birth": { dob: "2999-01-01" },
})) test(`rejects ${name}`, () => assert.equal(parse(changes).ok, false));

test("adults do not need a guardian", () => assert.equal(parse({ age: "18", guardian: "" }).ok, true));

test("typed line breaks cannot add fake lines to the email", () => {
  const r = parse({ fullName: "Asha\r\nAdult email: fake@example.com" });
  assert.equal(registrationEmail(r.data).split("\n").filter((l) => l.startsWith("Adult email:")).length, 1);
});

test("long answers are shortened", () => assert.equal(parse({ plans: "x".repeat(5000) }).data.plans.length, 600));

test("limits repeat submissions, then allows them again", () => {
  for (let i = 0; i < 5; i++) assert.equal(allow("t", 5, 1000, i), true);
  assert.equal(allow("t", 5, 1000, 10), false);
  assert.equal(allow("t", 5, 1000, 2000), true);
});

test("remembers delivered submissions", () => {
  delivered.add("one");
  assert.equal(delivered.has("one"), true);
  assert.equal(delivered.has("two"), false);
});
