import { readFileSync } from "node:fs";
import path from "node:path";

export type Cue = { start: number; end: number; text: string };

// "00:01:02.500" or "01:02.500" → seconds.
function toSeconds(stamp: string) {
  return stamp.split(":").reduce((total, part) => total * 60 + Number(part), 0);
}

// Reads a WebVTT file from public/ at build time (the site is a static export) and returns its
// cues, so a page can show the same words as a transcript without keeping a second copy.
export function readVttCues(publicPath: string): Cue[] {
  const file = readFileSync(path.join(process.cwd(), "public", publicPath), "utf8");

  return file.replace(/\r/g, "").split(/\n{2,}/).flatMap((block) => {
    const lines = block.split("\n");
    const timing = lines.findIndex((line) => line.includes("-->"));
    if (timing === -1) return [];

    const [start, end] = lines[timing].split("-->").map((stamp) => toSeconds(stamp.trim().split(/\s+/)[0]));
    const text = lines.slice(timing + 1).join(" ").replace(/<[^>]+>/g, "").trim();
    return text ? [{ start, end, text }] : [];
  });
}
