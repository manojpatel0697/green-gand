/** One JSON line per event, easy to search. Never pass personal details. */
export function log(level: "info" | "warn" | "error", event: string, detail: Record<string, string | number> = {}) {
  console[level](JSON.stringify({ time: new Date().toISOString(), level, event, ...detail }));
}
