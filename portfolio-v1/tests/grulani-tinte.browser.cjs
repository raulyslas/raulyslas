/* eslint-disable @typescript-eslint/no-require-imports */
const assert = require("node:assert/strict");
const { chromium, webkit } = require("playwright");
const sharp = require("sharp");
const fs = require("node:fs");
const { PREVIEW_ORIGIN = "http://127.0.0.1:4145", GRULANI_BROWSER, GRULANI_PROOF, CHROME } = process.env;

async function check(browser, width) {
  const page = await browser.newPage({
    viewport: { width, height: width < 600 ? 844 : 930 },
    reducedMotion: "no-preference",
  });
  const errors = [];
  page.on("pageerror", (e) => errors.push(e.message));
  page.on("response", (r) => {
    if (r.status() >= 400) errors.push(r.url());
  });
  await page.goto(PREVIEW_ORIGIN + "/grulani/mezcal/");
  await page.evaluate(() => document.fonts.ready);
  const hero = page.locator("#inicio");
  const poster = hero.locator("img").first();
  await poster.evaluate((img) => img.decode());
  const shot = async (name) => {
    const bytes = await page.screenshot();
    if (GRULANI_PROOF)
      await sharp(bytes)
        .webp({ quality: 96 })
        .toFile(GRULANI_PROOF + "/" + width + "-" + name + ".webp");
    return sharp(bytes).removeAlpha().raw().toBuffer();
  };
  await hero.evaluate(async (el) => {
    await Promise.all(el.getAnimations({ subtree: true }).map((a) => a.finished));
  });
  await shot("portada");
  const surface = await poster.evaluate((img) => {
    const c = document.createElement("canvas");
    c.width = 1440;
    c.height = 643;
    const ctx = c.getContext("2d");
    ctx.drawImage(img, 0, 0, c.width, c.height);
    function sample(x, y, w, h) {
      const px = ctx.getImageData(x, y, w, h).data;
      let warmth = 0,
        relief = 0;
      for (let j = 0; j < px.length; j += 4) {
        warmth += px[j] - px[j + 2];
        if (j % (4 * w)) relief += Math.abs(px[j + 1] - px[j - 3]);
      }
      return [warmth, relief].map((x) => +(x / (w * h)).toFixed(2));
    }
    return {
      glass: sample(944, 289, 22, 111),
      stone: sample(869, 563, 236, 58),
      gold: sample(899, 175, 37, 39),
    };
  });
  console.log(width, surface);
  assert.ok(Math.abs(surface.glass[0]) < 36 && surface.gold[0] > 45, "Clear mezcal, warm gold");
  assert.ok(surface.stone[1] > 4, "Broken stone grain across the plinth");
  assert.equal(await hero.locator("h1").textContent(), "Leyenda Contemporánea.");
  const title = hero.locator("h1");
  const water = hero.locator("canvas").first();
  const leaf = hero.locator("canvas").last();
  assert.equal(await hero.locator("canvas").count(), 2);
  const position = await leaf.boundingBox();
  assert.ok(await title.evaluate((h) => getComputedStyle(h).fontFamily.includes("Guela")));
  if (width >= 1000) {
    // At 5:4 and landscape tablet sizes the earlier long title entered the gold.
    for (const [w, h] of [
      [1050, 840],
      [930, 812],
      [768, 640],
      [1440, 930],
    ]) {
      await page.setViewportSize({ width: w, height: h });
      const heading = await title.boundingBox();
      const halo = await leaf.boundingBox();
      assert.ok(heading.x + heading.width < halo.x + halo.width * 0.03, "Claim clears the disc at " + w);
    }
  } else {
    const heading = await title.boundingBox();
    assert.ok(heading.x > 0 && heading.x + heading.width < width && heading.y + heading.height < position.y);
  }
  await page.waitForLoadState("networkidle");
  const read = () =>
    leaf.evaluate((c) => {
      const ctx = c.getContext("2d");
      const brightness = (x) => ctx.getImageData(x, 200, 1, 1).data[1];
      // The matte must hide the bottle and the back wall at every angle.
      const mask = ctx.getImageData(0, 0, c.width, c.height).data;
      let stray = 0;
      for (let i = 3; i < mask.length; i += 4) {
        const px = (i - 3) / 4,
          x = px % c.width,
          y = Math.floor(px / c.width);
        if ((x < 14 || x > 680 || y < 16 || (x > 307 && x < 379 && y > 118)) && mask[i] > 5) stray++;
      }
      return { contrast: brightness(92) - brightness(598), stray };
    });
  const result = [];
  for (const progress of [0.09, 0.84]) {
    await page.evaluate((f) => {
      const s = document.querySelector("#inicio");
      const layer = s.querySelector("canvas").parentElement;
      window.scrollTo({ top: (s.clientHeight - layer.clientHeight * 0.55) * f, behavior: "instant" });
    }, progress);
    await page.waitForFunction(
      (f) => {
        const s = document.querySelector("#inicio");
        const expected = Math.sin(Math.PI * f) ** 2;
        return Math.abs(Number(s.style.getPropertyValue("--glint")) - expected) < 0.025;
      },
      progress,
      { timeout: 5000 },
    );
    await page.evaluate(() => new Promise((r) => requestAnimationFrame(() => requestAnimationFrame(r))));
    const sample = await read();
    assert.equal(sample.stray, 0, "Gold reflection must not shift shadows or cover the bottle");
    result.push(sample.contrast);
  }
  console.log(width, "Light across gold leaf", result);
  assert.ok(result[0] > 15 && result[1] < -15, "The reflection must cross the whole disc");
  await page.emulateMedia({ reducedMotion: "reduce" });
  await water.waitFor({ state: "detached" });
  assert.equal(await hero.locator("canvas, img[aria-hidden]").count(), 0);
  assert.deepEqual(errors, []);
  await page.close();
}

async function run() {
  if (GRULANI_PROOF) fs.mkdirSync(GRULANI_PROOF, { recursive: true });
  const browser =
    GRULANI_BROWSER === "webkit"
      ? await webkit.launch()
      : await chromium.launch({ executablePath: CHROME, args: ["--enable-unsafe-swiftshader"] });
  try {
    for (const width of [1440, 390]) await check(browser, width);
  } finally {
    await browser.close();
  }
}
run().catch((e) => {
  console.error(e);
  process.exitCode = 1;
});
