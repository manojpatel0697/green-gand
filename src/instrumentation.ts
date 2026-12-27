import type { Instrumentation } from "next";
import { log } from "@/lib/log";

/** Records server errors without the message, which could repeat what a visitor typed. */
export const onRequestError: Instrumentation.onRequestError = (error, request, context) => {
  log("error", "server_error", {
    name: error instanceof Error ? error.name : "unknown",
    digest: typeof error === "object" && error && "digest" in error ? String(error.digest) : "",
    path: request.path.split("?")[0],
    route: context.routePath,
  });
};
