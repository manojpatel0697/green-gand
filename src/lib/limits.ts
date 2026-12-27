/**
 * Slows down repeat submissions. Counts live in this server's memory, so they reset on
 * restart, and the host may run several copies at once, so the limits are approximate.
 * For firm limits, add a rate limit rule in the Vercel Firewall.
 */
const hits = new Map<string, number[]>();

export function allow(key: string, max: number, windowMs: number, now = Date.now()) {
  const recent = (hits.get(key) ?? []).filter((t) => now - t < windowMs);
  if (recent.length >= max) {
    hits.set(key, recent);
    return false;
  }
  recent.push(now);
  hits.delete(key);
  hits.set(key, recent);
  // Drop the oldest entries so the map cannot grow without end.
  while (hits.size > 5000) hits.delete(hits.keys().next().value!);
  return true;
}

const sent = new Set<string>();

/** Remembers delivered submissions, so a retry after a lost reply is not emailed twice. */
export const delivered = {
  has: (id: string) => sent.has(id),
  add(id: string) {
    sent.add(id);
    if (sent.size > 1000) sent.delete(sent.values().next().value!);
  },
};
