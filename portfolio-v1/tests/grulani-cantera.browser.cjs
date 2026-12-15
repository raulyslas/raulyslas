/* eslint-disable @typescript-eslint/no-require-imports */
const assert = require("node:assert/strict");
const { chromium, webkit } = require("playwright");
const sharp = require("sharp");
const fs = require("node:fs");
const proof = process.env.GRULANI_PROOF;
const safari = process.env.GRULANI_BROWSER === "webkit";
const url = (process.env.PREVIEW_ORIGIN || "http://127.0.0.1:4145") + "/grulani/mezcal/v3/";
async function check(browser, width) {
  const mobile = width < 600;
  const page = await browser.newPage({
    viewport: { width, height: mobile ? 844 : 930 },
    reducedMotion: "reduce",
  });
  const errors = [];
  page.on("pageerror", (e) => errors.push(e.message));
  page.on("response", (r) => {
    if (r.status() >= 400) errors.push(r.url());
  });
  const response = await page.goto(url);
  assert.equal(response.status(), 200);
  await page.evaluate(() => document.fonts.ready);
  const hero = page.locator("#inicio"),
    light = hero.locator("canvas"),
    control = page.getByRole("slider");
  const capture = async (name) => {
    const img = await page.screenshot();
    if (proof)
      await sharp(img)
        .webp({ quality: 94 })
        .toFile(proof + "/" + width + "-" + name + ".webp");
    return sharp(img).removeAlpha().raw().toBuffer();
  };
  await hero.locator("img").evaluate((el) => el.decode());
  const poster = await capture("cover");
  await control.press("Home");
  await light.waitFor();
  const left = await capture("left");
  // Wait for the new exposure to paint rather than guessing how long decoding takes.
  const signature = (canvas) => {
    const ctx = canvas.getContext("2d");
    return ctx
      .getImageData(Math.floor(canvas.width * 0.32), Math.floor(canvas.height * 0.4), 32, 1)
      .data.join(",");
  };
  const initial = await light.evaluate(signature);
  await control.press("End");
  await page.waitForFunction(
    (previous) => {
      const canvas = document.querySelector("#inicio canvas");
      const ctx = canvas.getContext("2d");
      return (
        ctx
          .getImageData(Math.floor(canvas.width * 0.32), Math.floor(canvas.height * 0.4), 32, 1)
          .data.join(",") !== previous
      );
    },
    initial,
    { timeout: 5000 },
  );
  const right = await capture("right");
  const frame = await hero.locator("img").boundingBox();
  function sample(x0, y0, x1, y1) {
    let red = 0,
      change = 0,
      count = 0,
      delta = 0,
      grain = 0;
    for (
      let y = Math.max(1, Math.floor(frame.y + frame.height * y0));
      y < Math.min(page.viewportSize().height, frame.y + y1 * frame.height);
      y++
    ) {
      for (
        let x = Math.max(1, Math.floor(frame.x + frame.width * x0));
        x < Math.min(width, frame.x + frame.width * x1);
        x++
      ) {
        const i = 3 * (y * width + x);
        const diff =
          (left[i] - right[i]) * 0.3 +
          (left[i + 1] - right[i + 1]) * 0.6 +
          (left[i + 2] - right[i + 2]) * 0.1;
        delta += diff;
        change += Math.abs(diff);
        count++;
        if (poster[i] > 1.8 * poster[i + 1] && poster[i] > 1.8 * poster[i + 2]) red++;
        grain += Math.abs(poster[i + 1] - poster[i - 2]);
      }
    }
    assert.ok(count > 0);
    return [red, change, delta, grain].map((v) => +(v / count).toFixed(2));
  }
  // These narrow samples fall just outside the gold, on the back wall.
  // Measure the direction of the cast shadow separately from the highlight.
  const zones = {
    wall: sample(0.459, 0.111, 0.535, 0.146),
    base: sample(0.439, 0.88, 0.559, 0.965),
    haloLeft: sample(0.324, 0.38, 0.333, 0.416),
    haloRight: sample(0.667, 0.38, 0.676, 0.416),
    lintel: sample(0.41, 0.784, 0.588, 0.793),
  };
  if (!mobile)
    Object.assign(zones, {
      west: sample(0.14, 0.645, 0.208, 0.77),
      east: sample(0.792, 0.645, 0.86, 0.77),
      rock: sample(0.283, 0.866, 0.361, 0.962),
    });
  console.log(width, zones);
  assert.ok(zones.wall[0] > 0.9, "The back wall uses grana");
  if (!mobile) {
    assert.ok(zones.west[0] > 0.75 && zones.east[0] > 0.75, "Grana on both staircases");
    assert.ok(
      zones.west[1] > 2 && zones.east[1] > 2,
      "Stair shadows respond beyond the old central light crop",
    );
    assert.ok(zones.rock[3] > 3, "Stone grain and broken courses in front");
  }
  assert.ok(
    zones.base[1] > 2 && zones.lintel[1] > 2,
    "Both the stone relief and its frame respond to the light",
  );
  assert.ok(zones.haloLeft[2] > 8 && zones.haloRight[2] < -8, "The shadow behind the disc changes sides");
  const lineup = page.locator("#mezcales > img");
  await lineup.scrollIntoViewIfNeeded();
  await lineup.evaluate((image) => image.decode());
  const shot = await lineup.screenshot();
  if (proof)
    await sharp(shot)
      .webp({ quality: 95 })
      .toFile(proof + "/" + width + "-siete.webp");
  // The upper masonry and the step below all seven feet are unobstructed.
  // A return to the flat beige plane loses contrast across the entire bottom band.
  const { width: w, height: h } = await sharp(shot).metadata();
  async function band(y, height) {
    const { channels } = await sharp(shot)
      .extract({
        left: Math.floor(0.06 * w),
        top: Math.floor(h * y),
        width: Math.floor(0.88 * w),
        height: Math.floor(h * height),
      })
      .greyscale()
      .png()
      .toBuffer()
      .then((region) => sharp(region).stats());
    return channels[0];
  }
  const wall = await band(0.005, 0.057);
  const step = await band(0.887, 0.09);
  console.log(
    width,
    "lineup | mean / deviation",
    [wall.mean, wall.stdev, step.mean, step.stdev].map(Math.round),
  );
  assert.ok(
    wall.stdev > 10 && step.stdev > 10,
    "The wall and the step both have visible joints and relief",
  );
  assert.ok(Math.abs(wall.mean - step.mean) < 55, "The front course belongs to the same stone palette");
  assert.deepEqual(errors, []);
  await page.close();
}
async function run() {
  if (proof) fs.mkdirSync(proof, { recursive: true });
  const browser = safari
    ? await webkit.launch()
    : await chromium.launch({ executablePath: process.env.CHROME, args: ["--enable-unsafe-swiftshader"] });
  try {
    for (const width of safari ? [390] : [1440, 390]) await check(browser, width);
  } finally {
    await browser.close();
  }
}
run().catch((e) => {
  console.error(e);
  process.exitCode = 1;
});
