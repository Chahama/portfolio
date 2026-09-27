import fs from "node:fs";
import path from "node:path";

/**
 * Returns `src` when it points to a file that exists in /public (or is an absolute URL),
 * otherwise null. Pages are prerendered at build time, so a missing CV or photo simply
 * hides its button or image instead of shipping a broken link.
 *
 * Server components only (uses the file system).
 */
export function publicAsset(src: string | null | undefined): string | null {
  if (!src) return null;
  if (/^https?:\/\//i.test(src)) return src;
  const file = path.join(process.cwd(), "public", src.replace(/^\/+/, ""));
  return fs.existsSync(file) ? src : null;
}
