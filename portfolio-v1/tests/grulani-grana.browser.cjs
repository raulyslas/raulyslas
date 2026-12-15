/* eslint-disable @typescript-eslint/no-require-imports */
// Check displayed ink including decoded films and WebGL, not just CSS declarations.
const { chromium } = require("playwright");
const sharp = require("sharp");
const assert = require("node:assert/strict");
const origin = process.env.PREVIEW_ORIGIN || "http://127.0.0.1:4145";
const output = process.env.GRULANI_PROOF;

async function check(browser, width) {
  const page = await browser.newPage({
    viewport: { width, height: width === 390 ? 844 : 960 },
    reducedMotion: "reduce",
  });
  page.setDefaultTimeout(16000);
  const failures = [];
  page.on("pageerror", (e) => failures.push(e.message));
  const open = async (id) => {
    await page.goto(origin + "/grulani/?agave=jabali#" + id);
    await page.locator("#" + id + "-panel").waitFor();
    await page.evaluate(() => document.fonts.ready);
  };
  const path = (name) => output && output + "/" + width + "-" + name + ".png";
  async function sample(name, el) {
    await el.evaluate((e) => e.scrollIntoView({ block: "center" }));
    if (await el.evaluate((e) => e instanceof HTMLImageElement)) await el.evaluate((e) => e.decode());
    await page.waitForTimeout(200);
    const png = await el.screenshot({ path: path(name) });
    const pixels = await sharp(png).removeAlpha().raw().toBuffer();
    let grana = 0,
      scarlet = 0,
      pink = 0,
      gold = 0;
    for (let i = 0; i < pixels.length; i += 3) {
      const r = pixels[i],
        g = pixels[i + 1],
        b = pixels[i + 2];
      if (r > 170 && g > 125 && b < 90) gold++;
      if (r - g < 60 || r < 80) continue;
      const hue = (b - g) / (r - g);
      if (hue > 0.13 && hue < 0.39 && r < 218) grana++;
      if (Math.abs(hue) < 0.12 && r > 150) scarlet++;
      if (hue > 0.42 && hue < 0.62) pink++;
    }
    console.log(width, name, { grana, scarlet, pink, gold });
    if (name === "lumbre" && pink < 150) failures.push("Lumbre must stay fuchsia");
    if (grana < 40 || scarlet > grana * 0.12) failures.push(name + " should use grana");
    if (name === "sheet" && gold < 100) failures.push("Jabalí should keep its gold");
  }
  await open("identity");
  await page.evaluate(() => window.scrollTo(0, 0));
  await sample("cover", page.locator('section[aria-labelledby="case-title"]'));
  const film = async (name) => {
    const video = page.locator('video[src*="/' + name + '.mp4"]');
    await video.scrollIntoViewIfNeeded();
    await page.waitForFunction(() => document.querySelector("[role=tabpanel] video").readyState >= 2);
    if (name === "alphabet") {
      await page.getByRole("button", { name: "Play Original label combinations" }).click();
      await page.waitForFunction(() => document.querySelector("[role=tabpanel] video").currentTime > 0.42);
      await video.evaluate((v) => v.pause());
    }
    await sample(name, video);
  };
  await film("emblem");
  await open("materials");
  const swatch = page.locator('[aria-label="Palette materials"] button').first();
  if (!(await swatch.innerText()).includes("#A6193E")) failures.push("Palette hex");
  await sample("cochineal", swatch.locator("img"));
  await film("alphabet");
  await page.locator('select[aria-label="motif"]').selectOption("2");
  await sample("motif", page.getByRole("img", { name: "Jabalí motif" }));
  // Every sheet shares the red handwriting and stamp on the reverse.
  for (let index = 0; index < 7; index++) {
    await page.locator('select[aria-label="label"]').selectOption(String(index));
    const name = index === 2 ? "sheet" : index === 4 ? "lumbre" : "sheet-" + (index + 1);
    await sample(name, page.locator('img[src$="/label-' + (index + 1) + '.webp"]'));
  }
  await open("bottle");
  const viewer = page.locator("[data-bottle=ready]");
  await viewer.getByRole("img", { name: /Interactive Jabalí/ }).waitFor();
  await sample("bottle", viewer.locator("canvas"));
  await sample("photograph", page.locator('img[src$="/jabali.webp"]'));
  await open("launch");
  await sample("brochure", page.getByRole("region", { name: "Original Grulani website" }));
  await page.close();
  assert.deepEqual(failures, []);
}

(async () => {
  const browser = await chromium.launch({
    executablePath: process.env.CHROME,
    args: ["--enable-unsafe-swiftshader"],
  });
  try {
    for (const width of [1440, 390]) await check(browser, width);
  } finally {
    await browser.close();
  }
})().catch((e) => {
  console.error(e);
  process.exitCode = 1;
});
