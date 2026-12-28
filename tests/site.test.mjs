// Starts the built site and checks it the way a visitor would. Run `npm run build` first.
import assert from "node:assert/strict";
import { spawn } from "node:child_process";
import test, { after, before } from "node:test";

const PORT = 3199;
const BASE = `http://127.0.0.1:${PORT}`;
const PAGES = ["/", "/about", "/green-school", "/vision-2047", "/impact", "/join", "/schools", "/start-at-home", "/privacy", "/terms"];
const html = {};
let server;

before(async () => {
  server = spawn(process.execPath, [".next/standalone/server.js"], { stdio: "ignore", env: { ...process.env, PORT: String(PORT), HOSTNAME: "127.0.0.1" } });
  for (let i = 0; ; i++) {
    try {
      await fetch(`${BASE}/api/health`);
      break;
    } catch (e) {
      if (i > 60) throw e;
      await new Promise((r) => setTimeout(r, 250));
    }
  }
  for (const p of PAGES) html[p] = await (await fetch(BASE + p)).text();
});
after(() => server.kill());

const first = (s, re) => s.match(re)?.[1];

for (const p of PAGES)
  test(`${p} has one main heading, a description and a canonical link`, () => {
    assert.equal(html[p].match(/<h1[\s>]/g)?.length, 1);
    assert.ok(first(html[p], /<meta name="description" content="([^"]{50,})"/));
    assert.equal(first(html[p], /<link rel="canonical" href="([^"]+)"/)?.replace(/\/$/, ""), `https://thegreengang.life${p}`.replace(/\/$/, ""));
  });

test("page titles are unique", () => {
  const titles = PAGES.map((p) => first(html[p], /<title>([^<]+)/));
  assert.equal(new Set(titles).size, PAGES.length);
});

test("internal links work", async () => {
  const links = new Set(PAGES.flatMap((p) => [...html[p].matchAll(/<a [^>]*href="(\/[^"#]*)/g)].map((m) => m[1])));
  assert.ok(links.size >= PAGES.length);
  for (const l of links) assert.equal((await fetch(BASE + l)).status, 200, l);
});

test("security headers are set and no cookies are used", async () => {
  const { headers } = await fetch(BASE);
  for (const h of ["content-security-policy", "strict-transport-security", "x-frame-options", "x-content-type-options", "referrer-policy", "permissions-policy"])
    assert.ok(headers.get(h), h);
  assert.equal(headers.get("x-powered-by"), null);
  assert.equal(headers.get("set-cookie"), null);
});

test("private files are not served and unknown pages give a 404", async () => {
  for (const p of ["/.env", "/.env.production", "/.git/config", "/package.json", "/nothing-here"])
    assert.equal((await fetch(BASE + p)).status, 404, p);
});

test("health, sitemap and robots respond", async () => {
  assert.equal((await (await fetch(`${BASE}/api/health`)).json()).status, "ok");
  const map = await (await fetch(`${BASE}/sitemap.xml`)).text();
  for (const p of PAGES) assert.ok(map.includes(`https://thegreengang.life${p === "/" ? "" : p}<`), p);
  assert.match(await (await fetch(`${BASE}/robots.txt`)).text(), /Sitemap: https:\/\/thegreengang\.life/);
});
