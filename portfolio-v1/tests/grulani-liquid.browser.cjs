/* eslint-disable @typescript-eslint/no-require-imports */
// Run against the exported case with Playwright and Sharp on the module path.
const assert = require("node:assert/strict");
const { chromium } = require("playwright");
const sharp = require("sharp");

async function compare(a, b) {
  const pixels = async (png) => sharp(png).removeAlpha().raw().toBuffer({ resolveWithObject: true });
  const {
    data,
    info: { width, height },
  } = await pixels(a);
  const next = (await pixels(b)).data;
  let shoulder = 0,
    base = 0;
  for (let i = 0; i < data.length; i += 3) {
    if (Math.abs(data[i + 1] - next[i + 1]) < 4) continue;
    const y = i / (3 * width * height);
    if (y > 0.1 && y < 0.49) shoulder++;
    if (y > 0.75) base++;
  }
  return { shoulder, base };
}

async function check(browser, width, reduced) {
  const page = await browser.newPage({
    viewport: { width, height: width === 390 ? 844 : 960 },
    reducedMotion: reduced ? "reduce" : "no-preference",
  });
  const errors = [];
  page.on("pageerror", (e) => errors.push(e.message));
  page.on("console", (e) => {
    if (e.type() === "error") errors.push(e.text());
  });
  const origin = process.env.PREVIEW_ORIGIN || "http://127.0.0.1:4145";
  await page.goto(origin + "/grulani/#bottle");
  const viewer = page.locator("[data-bottle=ready]");
  await viewer.waitFor({ timeout: 20000 });
  await viewer.evaluate((e) => e.scrollIntoView({ block: "center" }));
  const canvas = viewer.locator("canvas");
  const picker = viewer.getByRole("combobox", { name: "agave" });
  await picker.selectOption("2");
  await viewer.getByRole("img", { name: /Interactive Jabalí/ }).waitFor();
  await page.waitForTimeout(500);
  const shot = (name) =>
    canvas.screenshot({
      path:
        process.env.GRULANI_PROOF &&
        process.env.GRULANI_PROOF + "/" + width + (reduced ? "-reduced-" : "-") + name + ".png",
    });
  const front = await shot("jabali");
  const { x, y, width: w, height: h } = await canvas.boundingBox();
  await page.mouse.move(x + w * 0.54, y + h * 0.54);
  await page.mouse.down();
  await page.mouse.move(x + w * 0.54 + 48, y + h * 0.54 + 6, { steps: 4 });
  await page.mouse.up();
  const after = await shot("release");
  await page.waitForTimeout(235);
  const wave = await shot("wave");
  await page.waitForTimeout(2700);
  const still = await shot("settled");
  await page.waitForTimeout(380);
  const final = await shot("rest");
  const delta = await compare(after, wave);
  const rest = await compare(still, final);
  const { data, info } = await sharp(front).removeAlpha().raw().toBuffer({ resolveWithObject: true });
  let red = 0;
  for (let i = 0; i < data.length; i += 3)
    if (data[i] > 125 && data[i] > data[i + 1] * 2 && data[i + 1] < 90) red++;
  const area = red / (info.height * info.height);
  console.log({ width, reduced, delta, rest, area });
  assert.ok(
    reduced ? delta.shoulder === 0 : delta.shoulder > h * 0.25,
    "The liquid must respond after release and respect reduced motion",
  );
  assert.equal(delta.base, 0, "The foot should stay still when the liquid moves");
  assert.deepEqual(rest, { shoulder: 0, base: 0 }, "The liquid must settle");
  assert.ok(area > 0.012, "The Jabalí red band should be visible from the photographic angle");
  await viewer.getByRole("button", { name: "Reset view" }).click();
  await viewer.getByRole("button", { name: "Back label" }).click();
  await page.waitForTimeout(880);
  await shot("dorso");
  await viewer.getByRole("button", { name: "View bottle" }).click();
  await page.waitForTimeout(880);
  await viewer.getByRole("button", { name: "Lift bottle" }).click();
  await page.waitForTimeout(1450);
  await shot("lift");
  assert.deepEqual(errors, []);
  await page.close();
}

(async () => {
  const browser = await chromium.launch({
    executablePath: process.env.CHROME || undefined,
    args: ["--enable-unsafe-swiftshader"],
  });
  try {
    await check(browser, 1440, false);
    await check(browser, 390, false);
    await check(browser, 390, true);
  } finally {
    await browser.close();
  }
})().catch((err) => {
  console.error(err);
  process.exitCode = 1;
});
