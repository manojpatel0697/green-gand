"use server";

import { headers } from "next/headers";
import { SendEmailCommand, SESv2Client } from "@aws-sdk/client-sesv2";
import { allow, delivered } from "@/lib/limits";
import { log } from "@/lib/log";
import { line, parseRegistration, registrationEmail } from "@/lib/registration";
import { TEAM_EMAIL } from "@/lib/site";

export type RegistrationResult = { ok: boolean; message: string };

const FAILED =
  "We could not send your registration just now. Please try again, or use “Copy responses” and email them to " +
  `${TEAM_EMAIL}.`;

const MINUTE = 60_000;

export async function register(form: FormData): Promise<RegistrationResult> {
  // Hidden field that people never see. Bots fill it in, so pretend it worked.
  if (line(form, "website", 200)) {
    log("info", "registration_bot_ignored");
    return { ok: true, message: "" };
  }

  const parsed = parseRegistration(form);
  if (!parsed.ok) return parsed;

  const id = line(form, "submissionId", 36);
  if (id && delivered.has(id)) return { ok: true, message: "" };

  // Caddy sets this to the visitor's real address. The second limit covers everyone together.
  const visitor = (await headers()).get("x-forwarded-for")?.slice(0, 200) ?? "unknown";
  if (!allow(`visitor:${visitor}`, 5, 10 * MINUTE) || !allow("everyone", 100, 60 * MINUTE)) {
    log("warn", "registration_rate_limited");
    return { ok: false, message: "Too many registrations were sent just now. Please wait ten minutes and try again." };
  }

  const from = process.env.SES_FROM_EMAIL;
  const region = process.env.SES_REGION;
  if (!from || !region) {
    log("error", "registration_not_configured", { fix: "Set SES_FROM_EMAIL and SES_REGION" });
    return { ok: false, message: FAILED };
  }

  const started = Date.now();
  try {
    // The AWS client waits longer between each retry.
    const ses = new SESv2Client({
      region,
      maxAttempts: 3,
      requestHandler: { connectionTimeout: 3000, requestTimeout: 5000, throwOnRequestTimeout: true },
    });
    await ses.send(
      new SendEmailCommand({
        FromEmailAddress: from,
        Destination: { ToAddresses: [process.env.REGISTRATION_TO_EMAIL || TEAM_EMAIL] },
        ReplyToAddresses: [parsed.data.email],
        Content: {
          Simple: {
            Subject: { Data: "New Green Gang registration", Charset: "UTF-8" },
            Body: { Text: { Data: registrationEmail(parsed.data), Charset: "UTF-8" } },
          },
        },
      }),
      { abortSignal: AbortSignal.timeout(20_000) },
    );
    if (id) delivered.add(id);
    log("info", "registration_sent", { ms: Date.now() - started });
    return { ok: true, message: "" };
  } catch (error) {
    // Log the reason only. Registrations contain children's details.
    log("error", "registration_failed", {
      reason: error instanceof Error ? error.name : "unknown",
      ms: Date.now() - started,
    });
    return { ok: false, message: FAILED };
  }
}
