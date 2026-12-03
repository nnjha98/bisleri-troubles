import { pathToFileURL } from "node:url";
import fs from "node:fs";
const root = process.cwd().split(String.fromCharCode(92)).join("/");
const { fetchOriginalTranscript, formatTranscriptText } = await import(pathToFileURL(root + "/src/transcript-fetch.js").href);
const list = JSON.parse(fs.readFileSync(root + "/research/the-troubles-of-bisleri/yt-recent.json", "utf8"));
const ids = process.argv.slice(2);
fs.mkdirSync(root + "/research/the-troubles-of-bisleri/transcripts", { recursive: true });
for (const id of ids) {
  const meta = list.find(x => x.id === id) || {};
  try {
    const t = await fetchOriginalTranscript(id);
    const text = formatTranscriptText(t.segments, 30);
    fs.writeFileSync(`${root}/research/the-troubles-of-bisleri/transcripts/${id}.txt`,
      `VIDEO: ${meta.title}\nCHANNEL: ${meta.ch}\nPUBLISHED: ${meta.when}\nVIEWS: ${meta.views}\nLANG: ${t.lang}\nTRANSCRIPT:\n${text}\n`);
    console.log("ok", id, t.lang, text.length, meta.title);
  } catch (e) { console.log("fail", id, e.message); }
}
