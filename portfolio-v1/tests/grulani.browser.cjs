// Run against the built site with Node and Playwright on the module path.
// These standalone CommonJS guards resolve the browser from NODE_PATH.
/* eslint-disable @typescript-eslint/no-require-imports */
const assert = require("node:assert/strict");
const { chromium } = require("playwright");
const url = (process.env.PREVIEW_ORIGIN || "http://localhost:4137") + "/grulani";
const output = process.env.GRULANI_PROOF;
const errors = [];

async function run() {
  const browser = await chromium.launch({
    executablePath: process.env.CHROME || undefined,
    args: ["--enable-unsafe-swiftshader"],
  });
  try {
    for (const width of [1440, 390]) {
      const page = await browser.newPage({
        viewport: { width, height: width === 390 ? 844 : 960 },
        hasTouch: width < 400,
        reducedMotion: "reduce",
      });
      page.on("pageerror", (error) => errors.push(error.message));
      page.on("console", (event) => {
        if (event.type() === "error") errors.push(event.text());
      });
      page.on("response", (r) => {
        if (r.status() >= 400) errors.push(r.url());
      });
      const response = await page.goto(url);
      assert.equal(response.status(), 200, "Grulani preview should be available");
      await page.waitForSelector("[role=tab]");
      await page.evaluate(() => document.fonts.ready);
      const tabs = page.getByRole("tab");
      assert.equal(await tabs.count(), 5);
      const shot = async (name) => {
        if (output) await page.screenshot({ path: output + "/" + width + "-" + name + ".png" });
      };
      for (let i = 0; i < 5; i++) {
        if (i) {
          await page.evaluate(() => window.scrollTo(0, 0));
          await tabs.nth(i).focus();
          await page.keyboard.press("Enter");
        }
        const panel = page.getByRole("tabpanel");
        await page.locator("#" + (await tabs.nth(i).getAttribute("aria-controls"))).waitFor();
        await panel.getByRole("heading", { level: 2 }).waitFor();
        assert.equal(
          await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth),
          true,
          "No horizontal page overflow",
        );
        if (i === 0) {
          await page.locator("[data-bottle=ready]").waitFor();
          await shot("intro");
        }
        if (i === 2) {
          const samples = page.getByRole("list", { name: "Palette materials" });
          assert.equal(await samples.getByRole("listitem").count(), 6);
          await samples.evaluate((e) => e.scrollIntoView({ block: "center" }));
          await page.mouse.move(0, 0);
          await shot("materials");
          const film = panel.locator("video");
          await film.scrollIntoViewIfNeeded();
          assert.equal(await film.evaluate((v) => v.paused), true, "Respect reduced motion");
          await panel.getByRole("button", { name: "Play Original label combinations" }).click();
          await page.waitForFunction(
            () => document.querySelector("[role=tabpanel] video").currentTime > 0.18,
          );
          await panel.getByRole("button", { name: "Pause Original label combinations" }).click();
        }
        if (i === 3) {
          const viewer = page.locator("[data-bottle=ready]");
          await viewer.waitFor({ timeout: 20000 });
          await viewer.evaluate((e) => window.scrollBy(0, e.getBoundingClientRect().top - 158));
          await page.mouse.move(0, 0);
          const canvas = viewer.locator("canvas");
          const before = await canvas.screenshot();
          await shot("bottle");
          const { x, y, width: w, height: h } = await canvas.boundingBox();
          await page.mouse.move(x + w / 2, y + h / 2);
          await page.mouse.down();
          await page.mouse.move(x + w / 2 + 100, y + h / 2 - 36, { steps: 6 });
          await page.mouse.up();
          await page.waitForTimeout(300);
          assert.notDeepEqual(await canvas.screenshot(), before, "Dragging turns the bottle");
          await viewer.getByRole("button", { name: "Reset view" }).click();
          await viewer.getByRole("button", { name: "Lift bottle" }).click();
          await viewer.getByRole("button", { name: "Replace bottle" }).waitFor();
          await page.waitForTimeout(250);
          assert.notDeepEqual(await canvas.screenshot(), before, "Lifting reveals the base");
          await shot("separated");
          await viewer.getByRole("button", { name: "Replace bottle" }).click();
          await viewer.getByRole("button", { name: "Lift bottle" }).waitFor();
          const agave = viewer.getByRole("combobox", { name: "agave" });
          for (let i = 1; i <= 7; i++) {
            await viewer.getByRole("button", { name: "Next agave" }).click();
            await page.waitForFunction(
              (value) => document.querySelector('[aria-label="agave"]').value === String(value),
              i % 7,
            );
            assert.equal(await agave.inputValue(), String(i % 7));
          }
          await viewer.getByRole("button", { name: "Zoom in" }).click();
          await viewer.getByRole("button", { name: "Zoom out" }).click();
          await canvas.focus();
          await page.keyboard.press("ArrowRight");
          await page.keyboard.press("Home");
        }
        if (i === 2) {
          const gallery = panel.getByRole("combobox", { name: "label", exact: true });
          const count = 7;
          assert.equal(await gallery.locator("option").count(), count);
          for (let index = 0; index < count; index++) {
            await gallery.selectOption(String(index));
            await gallery
              .locator("xpath=../../..")
              .locator("img")
              .evaluate((im) => im.decode());
          }
        }
        for (const img of await panel.locator("img").all()) {
          await img.scrollIntoViewIfNeeded();
          await img.evaluate((im) => im.decode());
        }
      }
      await page.goBack();
      await page.locator("#bottle-panel").waitFor();
      console.log(width, "chapters, images, seven labels, drag, lift, zoom, reset and back passed");
      await page.close();
    }
    const fallback = await browser.newPage();
    await fallback.addInitScript(() => {
      const get = HTMLCanvasElement.prototype.getContext;
      HTMLCanvasElement.prototype.getContext = function (type, ...args) {
        return type.startsWith("webgl") ? null : get.call(this, type, ...args);
      };
    });
    await fallback.goto(url + "#bottle");
    await fallback
      .locator("[data-bottle=fallback] img")
      .first()
      .evaluate((im) => im.decode());
    console.log("WebGL fallback passed");
    assert.deepEqual(errors, []);
  } finally {
    await browser.close();
  }
}
run().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
