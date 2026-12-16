/* eslint-disable @typescript-eslint/no-require-imports */
// Run against the exported Grulani site with Playwright and sharp.
const assert = require("node:assert/strict");
const { chromium } = require("playwright");
const sharp = require("sharp");
const url = (process.env.PREVIEW_ORIGIN || "http://127.0.0.1:4145") + "/grulani/mezcal/";

async function compare(a, b) {
  const count = async (buf) => sharp(buf).greyscale().raw().toBuffer();
  const [lhs, rhs] = await Promise.all([count(a), count(b)]);
  let changed = 0;
  for (let i = 0; i < lhs.length; i++) if (Math.abs(lhs[i] - rhs[i]) > 4) changed++;
  return changed;
}

async function check(browser, width, reduced) {
  const mobile = width < 500,
    height = mobile ? 844 : 960;
  const page = await browser.newPage({
    viewport: { width, height },
    hasTouch: mobile,
    reducedMotion: reduced ? "reduce" : "no-preference",
  });
  const errors = [];
  page.on("pageerror", (e) => errors.push(e.message));
  page.on("response", (r) => {
    if (r.status() >= 400) errors.push(r.url());
  });
  const seed = new Date();
  await page.clock.install({ time: seed });
  await page.goto(url);
  await page.evaluate(() => document.fonts.ready);
  if (!reduced) {
    await page.locator("#inicio img[aria-hidden]").waitFor();
    // Hold the metal ink at full reflection to isolate the waterline.
    await page.mouse.move(Math.round(width * 0.73), height * 0.48);
    await page.waitForFunction(
      () => Number(getComputedStyle(document.querySelector("#inicio img[aria-hidden]")).opacity) > 0.99,
    );
  }
  await page.waitForTimeout(1000);
  const vessel = page.locator("[data-vessel=ready] canvas");
  for (const live of [false, true]) {
    if (live) {
      await page.clock.resume();
      await page.locator("#mezcales").scrollIntoViewIfNeeded();
      await vessel.waitFor({ timeout: 15000 });
      await vessel.evaluate((e) => e.scrollIntoView({ block: "center", behavior: "instant" }));
      await page.waitForTimeout(1900);
    }
    await page.clock.pauseAt(new Date(seed.getTime() + (live ? 120000 : 60000)));
    const key = width + "-" + (live ? "catalogue" : "cover") + (reduced ? "-reduced" : "");
    const scrollFrame = async (top) => {
      await page.evaluate((top) => scrollBy({ top, behavior: "instant" }), top);
      // The compositor dispatches native scroll events independently of the test clock.
      await page.waitForTimeout(32);
      await page.clock.runFor(16);
    };
    for (const dy of [10, 23, 31, 24, 10]) await scrollFrame(dy);
    await page.clock.runFor(80);
    const box = await (live ? vessel : page.locator("#inicio img").first()).boundingBox();
    const center = box.x + box.width * (live || mobile ? 0.5 : 0.71);
    const clip = (top, portion) => ({
      x: Math.round(center - box.height * 0.16),
      y: Math.round(box.y + box.height * top),
      width: Math.round(box.height * 0.32),
      height: Math.round(box.height * portion),
    });
    const shot = async (name) => {
      const buf = await page.screenshot({
        path: process.env.GRULANI_PROOF
          ? process.env.GRULANI_PROOF + "/" + key + "-" + name + ".png"
          : undefined,
      });
      const crop = (rect) =>
        sharp(buf)
          .extract({ left: rect.x, top: rect.y, width: rect.width, height: rect.height })
          .png()
          .toBuffer();
      return {
        surface: await crop(clip(live ? 0.14 : 0.268, live ? 0.31 : 0.131)),
        label: await crop(clip(0.55, 0.13)),
      };
    };
    // Leave the animation clock paused until the browser has finished compositing the foil.
    if (!live) await page.waitForTimeout(800);
    const release = await shot("release");
    await page.clock.runFor(144);
    const recoil = await shot("recoil");
    await page.clock.runFor(2150);
    const rest = await shot("rest");
    await page.clock.runFor(350);
    const later = await shot("later");
    const moving = Math.max(
      await compare(release.surface, rest.surface),
      await compare(recoil.surface, rest.surface),
    );
    const label = await compare(release.label, rest.label),
      drift = await compare(rest.surface, later.surface);
    console.log(key, { moving, label, drift });
    assert.ok(
      reduced ? moving === 0 : moving > 25,
      key + " should " + (reduced ? "stay still" : "rebound after scrolling stops"),
    );
    assert.equal(label, 0, key + " label should stay still");
    assert.equal(drift, 0, key + " should settle");
    if (!live && !mobile && !reduced) {
      // The refracted surface fades out at equilibrium, leaving the original
      // exposure. Sample its centre while the page is still travelling.
      const surface = page.locator("#inicio canvas").first();
      const alpha = () =>
        surface.evaluate(
          (el) => el.getContext("2d").getImageData(el.width / 2, el.height / 2, 1, 1).data[3],
        );
      const cruise = [];
      for (let i = 0; i < 116; i++) {
        await scrollFrame(2);
        if (i < 20 || i >= 104) cruise.push(await alpha());
      }
      const braking = [];
      for (let i = 0; i < 20; i++) {
        await page.clock.runFor(16);
        braking.push(await alpha());
      }
      assert.ok(Math.max(...cruise.slice(0, 20)) > 80, "Starting should excite the liquid");
      assert.ok(Math.max(...cruise.slice(20)) < 20, "Constant speed should not sustain a wave");
      assert.ok(Math.max(...braking) > 80, "Braking should excite the liquid again");
      console.log("Steady scroll, start and braking passed");
    }
  }
  assert.deepEqual(errors, []);
  await page.close();
}

async function run() {
  const browser = await chromium.launch({
    executablePath: process.env.CHROME,
    args: ["--enable-unsafe-swiftshader"],
  });
  try {
    await check(browser, 1440, false);
    await check(browser, 390, false);
    await check(browser, 390, true);
  } finally {
    await browser.close();
  }
}
run().catch((e) => {
  console.error(e);
  process.exitCode = 1;
});
