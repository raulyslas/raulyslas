/* eslint-disable @typescript-eslint/no-require-imports */
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const { chromium, webkit } = require("playwright");
const sharp = require("sharp");
const { PREVIEW_ORIGIN = "http://127.0.0.1:4145", GRULANI_PREVIOUS, GRULANI_PROOF, CHROME } = process.env;
const safari = process.env.GRULANI_BROWSER === "webkit";
const legacy = /\/assets\/grulani\/solar\/(?:small\/)?(?:patio|luz-\d+)\.webp$/;
async function run() {
  const browser = safari
    ? await webkit.launch()
    : await chromium.launch({ executablePath: CHROME, args: ["--enable-unsafe-swiftshader"] });
  try {
    const page = await browser.newPage({
      viewport: { width: 1161, height: 1262 },
      deviceScaleFactor: 2,
      reducedMotion: "reduce",
    });
    const stale = [],
      errors = [];
    page.on("pageerror", (e) => errors.push(e.message));
    page.on("request", (r) => {
      if (legacy.test(r.url())) stale.push(r.url());
    });
    // Optionally replay the archived green files at their old cache keys.
    if (GRULANI_PREVIOUS)
      await page.route(legacy, (route) => {
        const file = path.join(GRULANI_PREVIOUS, path.basename(route.request().url()));
        return fs.existsSync(file) ? route.fulfill({ path: file }) : route.continue();
      });
    const result = await page.goto(PREVIEW_ORIGIN + "/grulani/mezcal/v3/");
    assert.equal(result.status(), 200);
    const hero = page.locator("#inicio"),
      title = hero.getByRole("heading", { level: 1 }),
      poster = hero.locator("img");
    await page.evaluate(() => document.fonts.ready);
    await poster.evaluate((img) => img.decode());
    if (GRULANI_PROOF) {
      fs.mkdirSync(GRULANI_PROOF, { recursive: true });
      await sharp(await page.screenshot())
        .webp({ quality: 95 })
        .toFile(path.join(GRULANI_PROOF, "1161-cover.webp"));
    }
    await hero.getByRole("slider").press("End");
    await hero.locator("canvas").waitFor();
    console.log("Prior image URLs", stale, "Title", await title.innerText());
    assert.deepEqual(
      stale,
      [],
      "The poster and the light sequence must not use the former green scene URLs",
    );
    assert.equal(await title.textContent(), "Leyenda Contemporánea.");
    assert.doesNotMatch(await page.locator("main").innerText(), /boca de fuego/i);
    for (const [width, height] of [
      [1161, 1262],
      [390, 844],
      [768, 1024],
      [1440, 930],
      [1366, 768],
      [320, 568],
      [844, 390],
      [900, 750],
      [390, 844],
    ]) {
      await page.setViewportSize({ width, height });
      await poster.evaluate((img) => img.decode());
      const box = await title.boundingBox(),
        shot = await poster.boundingBox();
      const rgb = await hero
        .locator("canvas")
        .evaluate((c) =>
          Array.from(
            c.getContext("2d").getImageData(Math.round(c.width * 0.315), Math.round(c.height * 0.33), 1, 1)
              .data,
          ),
        );
      assert.ok(rgb[0] > rgb[1] * 1.8 && rgb[0] > rgb[2] * 1.8, "The animated wall is grana");
      assert.ok(
        box.x >= 0 && box.x + box.width <= width + 1 && box.y + box.height < shot.y + 0.16 * shot.height,
        "Claim fits above the gold at " + width,
      );
      assert.ok(
        await title.evaluate(
          (h) => h.scrollWidth <= h.clientWidth + 1 && getComputedStyle(h).fontFamily.includes("Guela"),
        ),
        "Galano fits at " + width,
      );
    }
    await page.getByRole("button", { name: "English", exact: true }).click();
    assert.equal(await title.textContent(), "Contemporary legend");
    assert.doesNotMatch(await page.locator("main").innerText(), /mouth of fire/i);
    assert.deepEqual(errors, []);
    console.log("Portrait, phone and wide covers, both languages and legacy image checks passed");
  } finally {
    await browser.close();
  }
}
run().catch((e) => {
  console.error(e);
  process.exitCode = 1;
});
