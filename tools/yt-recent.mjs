// Search YouTube for several queries, keep videos whose upload age is <= 12 months, print a ranked list.
import { pathToFileURL } from "node:url";
import fs from "node:fs";
const root = process.cwd().split(String.fromCharCode(92)).join("/");
const { searchVideos } = await import(pathToFileURL(root + "/src/youtube.js").href);
const queries = process.argv.slice(2);
const seen = new Map();
for (const q of queries) {
  let v = [];
  try { v = await searchVideos(q, 30); } catch (e) { console.error("fail", q, e.message); }
  for (const x of v) if (!seen.has(x.video_id)) seen.set(x.video_id, { ...x, q });
}
function ageDays(t) {
  const m = String(t || "").match(/(\d+)\s*(hour|day|week|month|year)/i);
  if (!m) return 9999;
  return Number(m[1]) * { hour: 0.05, day: 1, week: 7, month: 30, year: 365 }[m[2].toLowerCase()];
}
const out = [...seen.values()]
  .filter(x => /bisleri/i.test((x.title || "") + " " + (x.channel_name || x.channel || "")))
  .map(x => ({ id: x.video_id, title: x.title, ch: x.channel_name || x.channel, views: x.view_count, when: x.published_at_text, age: ageDays(x.published_at_text), len: x.duration_text || x.duration }))
  .filter(x => x.age <= 400)
  .sort((a, b) => (b.views || 0) - (a.views || 0));
fs.writeFileSync(process.env.OUT || "yt-recent.json", JSON.stringify(out, null, 1));
for (const x of out) console.log(`${x.id} | ${x.views} | ${x.when} | ${x.len} | ${x.ch} | ${x.title}`);
console.log("total", out.length, "of", seen.size);
