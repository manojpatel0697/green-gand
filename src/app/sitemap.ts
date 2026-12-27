import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  return ["", "/about", "/green-school", "/vision-2047", "/impact", "/start-at-home", "/join", "/privacy", "/terms"].map(
    (path) => ({ url: `${SITE_URL}${path}` }),
  );
}
