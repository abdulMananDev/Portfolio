/**
 * Checks the translations against the text in the code: `npm run i18n`.
 *
 * English lives in the code, inside t("…"), rich("…") or msg("…"). This finds
 * all of it, then reports what each language is missing, what nobody uses any
 * more, and {placeholders} that don't match. `npm run i18n -- --write` adds
 * what is missing as empty strings to fill in, and removes what is unused.
 */
import { readdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import ts from "typescript";

const LANGS = ["ar", "de", "es", "hi", "ru"];
const FOLDER = "lib/i18n/messages";
/** Where each file's text is needed. The first match wins; the rest is "common". */
const AREAS = [
  ["shell", /^components\/(Nav|NightSwitch|NotFound|language\/.*)\.tsx$/],
  [
    "home",
    /^components\/(atlas|card|hours|skills)\/|^components\/jobs\/(Reskin|Visits)|^components\/Rows/,
  ],
  ["work", /^components\/(map\/|work\/(Access|LongList|Scores))/],
  ["tea", /^components\/tea\//],
  ["states", /^lib\/us-states/],
  [
    "server",
    /^components\/(pages\/|(About|Contact|Experience|NextPoster|Statement)\.tsx|work\/figures)|^lib\/(case-studies|site)/,
  ],
];
const ORDER = ["shell", "common", "home", "work", "tea", "states", "server"];
const areaOf = (file) =>
  // Skills.tsx is the one server component among the home page's folders
  file.endsWith("skills/Skills.tsx")
    ? "server"
    : (AREAS.find(([, test]) => test.test(file))?.[0] ?? "common");

/** text -> the areas that use it */
const used = new Map();
const add = (text, file) => {
  if (!used.has(text)) used.set(text, new Set());
  used.get(text).add(areaOf(file));
};
function texts(node) {
  if (!node) return [];
  if (ts.isStringLiteralLike(node)) return [node.text];
  if (ts.isConditionalExpression(node))
    return [...texts(node.whenTrue), ...texts(node.whenFalse)];
  return [];
}
function read(file) {
  const source = readFileSync(file, "utf8");
  const tree = ts.createSourceFile(
    file,
    source,
    ts.ScriptTarget.Latest,
    true,
    file.endsWith("x") ? ts.ScriptKind.TSX : ts.ScriptKind.TS,
  );
  const visit = (node) => {
    if (ts.isCallExpression(node) && ts.isIdentifier(node.expression)) {
      const name = node.expression.text;
      if (["t", "rich", "msg"].includes(name))
        texts(node.arguments[0]).forEach((s) => add(s, file));
      // ["Online", "Shop"].map(msg)
    }
    if (
      ts.isCallExpression(node) &&
      node.arguments[0]?.getText() === "msg" &&
      ts.isPropertyAccessExpression(node.expression) &&
      ts.isArrayLiteralExpression(node.expression.expression)
    )
      node.expression.expression.elements
        .flatMap(texts)
        .forEach((s) => add(s, file));
    // State names come with their outlines: ["Texas", "M…"]
    if (
      file.endsWith("us-states.ts") &&
      ts.isArrayLiteralExpression(node) &&
      node.elements.length === 2 &&
      node.elements.every(ts.isStringLiteralLike)
    )
      add(node.elements[0].text, file);
    ts.forEachChild(node, visit);
  };
  visit(tree);
}
for (const folder of ["app", "components", "lib"])
  for (const f of readdirSync(folder, { recursive: true }))
    if (/\.tsx?$/.test(f) && !f.endsWith(".worker.ts"))
      read(join(folder, f).replaceAll("\\", "/"));

/** The one area a text is stored in: shared by several pages means shell or common */
function home(areas) {
  const sent = [...areas].filter((a) => a !== "server");
  if (!sent.length) return "server";
  if (areas.has("shell")) return "shell";
  return sent.length === 1 ? sent[0] : "common";
}
const wanted = Object.fromEntries(ORDER.map((a) => [a, []]));
for (const [text, areas] of used) wanted[home(areas)].push(text);

const holes = (s) => [...new Set(s.match(/\{\w+\}/g) ?? [])].sort().join();
const write = process.argv.includes("--write");
let problems = 0;
const say = (lang, what, text) => {
  problems++;
  console.log(`${lang}  ${what}: ${text}`);
};
for (const lang of LANGS) {
  const file = `${FOLDER}/${lang}.json`;
  const now = JSON.parse(readFileSync(file, "utf8"));
  const all = Object.assign({}, ...Object.values(now));
  const next = {};
  for (const area of ORDER) {
    next[area] = {};
    for (const text of wanted[area]) {
      next[area][text] = all[text] ?? "";
      if (!all[text]) say(lang, "missing", text);
      else {
        if (now[area]?.[text] === undefined)
          say(lang, `belongs in "${area}"`, text);
        if (holes(text) !== holes(all[text]))
          say(lang, "placeholders differ", text);
      }
    }
  }
  for (const text of Object.keys(all))
    if (!used.has(text)) say(lang, "unused", text);
  if (write) writeFileSync(file, `${JSON.stringify(next, null, 2)}\n`);
}
const count = `${used.size} texts, ${LANGS.length} languages`;
if (problems) {
  console.log(
    `\n${count}, ${problems} problems${write ? ". Files updated." : ""}`,
  );
  if (!write) process.exitCode = 1;
} else console.log(`${count}. All translated.`);
