import { connection } from "next/server";

/** For uptime monitors. `email` says whether SES is configured, not whether it works. */
export async function GET() {
  await connection();
  const email = Boolean(process.env.SES_FROM_EMAIL && process.env.SES_REGION);
  return Response.json(
    { status: "ok", email: email ? "configured" : "not configured" },
    { headers: { "Cache-Control": "no-store" } },
  );
}
