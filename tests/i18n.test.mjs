// UI language follows Obsidian: zh / zh-TW show Chinese, everything else English.
import { test } from "node:test";
import assert from "node:assert/strict";
import { mkdtempSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import path from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";
import esbuild from "esbuild";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const outDir = mkdtempSync(path.join(tmpdir(), "crisp-pets-i18n-"));

async function load(language) {
  const stub = path.join(outDir, `obsidian-${language}.mjs`);
  writeFileSync(stub, `export const getLanguage = () => ${JSON.stringify(language)};\nexport function setIcon() {}\n`);
  const bundle = async (name) => {
    const outfile = path.join(outDir, `${name}-${language}.mjs`);
    await esbuild.build({
      entryPoints: [path.join(root, `src/${name}.ts`)],
      bundle: true,
      format: "esm",
      platform: "node",
      outfile,
      logLevel: "error",
      alias: { obsidian: stub },
    });
    return import(pathToFileURL(outfile).href);
  };
  return { panel: await bundle("panel-model"), pulse: await bundle("pulse") };
}

const all = () => true;
const idle = { status: "idle", todayCount: 2, goal: 8, entitled: true };

test("English Obsidian shows English panel text", async () => {
  const { panel, pulse } = await load("en");
  const card = panel.focusCard(idle, all);
  assert.equal(card.label, "Focus");
  assert.equal(card.caption, "Today: 2 / 8 pomodoros");
  assert.equal(card.primary.label, "Start pomodoro");
  assert.equal(panel.shortcuts(all)[0].label, "Quick memo");
  assert.equal(panel.pulseTiles({ score: 3, streak: 4 }, all)[1].label, "Day streak");
  const reactions = pulse.pulseReactions(
    { date: "d", active: false, streak: 1 },
    { date: "d", active: true, streak: 1 },
    10,
    null,
  );
  assert.equal(reactions[0].text, "Off to a start today");
});

test("zh and zh-TW keep Chinese", async () => {
  for (const language of ["zh", "zh-TW"]) {
    const { panel } = await load(language);
    assert.equal(panel.focusCard(idle, all).label, "专注");
    assert.equal(panel.shortcuts(all)[0].label, "记速记");
  }
});

test("other languages such as ja fall back to English", async () => {
  const { panel } = await load("ja");
  assert.equal(panel.focusCard(idle, all).label, "Focus");
});
