import { statSync } from "node:fs";
import { join } from "node:path";
import { sitePath } from "./site-path";

export function webLink(value?: string) {
  if (!value || !/^https?:\/\/[^/\s]/i.test(value) || /[\s\\]/.test(value)) return;
  try {
    const url = new URL(value);
    if (url.username || url.password || !url.hostname.includes(".")) return;
    return url.href;
  } catch {
    return;
  }
}

export function localCV(filename: string) {
  if (!/^[\w -]+\.pdf$/i.test(filename)) return;
  const file = statSync(join(process.cwd(), "public", filename), { throwIfNoEntry: false });
  if (file?.isFile() && file.size > 0) return sitePath("/" + encodeURIComponent(filename));
}
