import assert from "node:assert/strict";
import { readFileSync, readdirSync } from "node:fs";
import course from "./.next/check-course/index.js";

const { allItems, allLessons, dialogues, path } = course;
const audio = JSON.parse(readFileSync("content/audio.json", "utf8"));
const sources = JSON.parse(readFileSync("content/credits.json", "utf8"));
const files = new Set(readdirSync("public/audio"));
const key = (text) =>
  text
    .toLowerCase()
    .replace(/[^a-z]+/g, "-")
    .replace(/^-|-$/g, "");
function checkFile(id) {
  assert(files.has(id + ".mp3"), "Missing recording for " + id);
  const bytes = readFileSync("public/audio/" + id + ".mp3");
  assert(
    bytes.length > 1600 && (bytes[0] === 255 || bytes.toString("ascii", 0, 3) === "ID3"),
    "Invalid MP3 for " + id,
  );
}
function check(text) {
  const id = key(text);
  assert(audio[id], "Unmapped phrase " + text);
  assert.equal(audio[id].join("-"), id, "Wrong words for " + text);
  checkFile(id);
  for (const word of audio[id]) {
    checkFile(word);
    const [speaker, license, url] = sources[word];
    assert(speaker && license && url.startsWith("https://commons.wikimedia.org/wiki/File:"));
    assert(
      key(
        url
          .split(")-")
          .at(-1)
          .replace(/\.(wav|ogg)$/, ""),
      ).endsWith(word) ||
        (word === "kita" && url.endsWith("kita-pronoun.ogg")),
      "Check source for " + word,
    );
  }
}
assert.equal(new Set(path.map((n) => n.id)).size, path.length);
assert.equal(new Set(allItems.map((i) => i.id)).size, allItems.length);
assert.equal(new Set(allItems.map((i) => i.en)).size, allItems.length);
assert.equal(Object.keys(audio).length, allItems.length);
for (const i of allItems) check(i.tl);
for (const d of dialogues) {
  for (const t of d.turns) {
    if (t.who === "them") check(t.tl);
    else if (t.options) {
      assert.equal(t.options.filter((o) => o.correct).length, 1);
      for (const o of t.options) check(o.tl);
    } else check(t.model);
  }
}
console.log(
  `Verified ${allLessons.length} lessons, ${allItems.length} items, ${dialogues.length} dialogues, ${files.size} local MP3s.`,
);
