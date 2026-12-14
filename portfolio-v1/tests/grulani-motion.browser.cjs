// Run against the same built export as grulani.browser.cjs, including Sanofi.
// These standalone CommonJS guards resolve the browser from NODE_PATH.
/* eslint-disable @typescript-eslint/no-require-imports */
const assert = require("node:assert/strict");
const { chromium } = require("playwright");
const origin = process.env.PREVIEW_ORIGIN || "http://127.0.0.1:4145";
const output = process.env.GRULANI_PROOF;
async function run() {
  const browser = await chromium.launch({
    executablePath: process.env.CHROME,
    args: ["--enable-unsafe-swiftshader"],
  });
  try {
    for (const width of [1440, 390]) {
      const page = await browser.newPage({
        viewport: { width, height: width === 390 ? 844 : 960 },
        hasTouch: width < 400,
      });
      const errors = [];
      page.on("pageerror", (e) => errors.push(e.message));
      page.on("response", (r) => {
        if (r.status() >= 400) errors.push(r.url());
      });
      const proof = async (name) => {
        if (output) await page.screenshot({ path: output + "/" + width + "-" + name + ".png" });
      };
      const center = async (selector) => {
        const el = page.locator(selector);
        await el.evaluate((e) => e.scrollIntoView({ block: "center", behavior: "instant" }));
        await page.mouse.move(2, 2);
        await page.waitForTimeout(540);
        return el;
      };
      const top = async () => {
        await page.evaluate(() => window.scrollTo(0, 0));
        await page.waitForTimeout(150);
      };
      const metrics = [];
      for (const slug of ["sanofi", "grulani"]) {
        await page.goto(origin + "/" + slug + "/");
        await page.evaluate(() => document.fonts.ready);
        await page.waitForSelector("[role=tab]");
        await page.waitForTimeout(500);
        assert.equal(
          await page.locator("#case-tabs").getAttribute("data-indicator-ready"),
          "true",
          slug + ": measured tab indicator",
        );
        if (slug === "grulani") await proof("opening");
        await page.getByRole("tab").nth(1).click();
        await page.waitForTimeout(650);
        const panel = page.getByRole("tabpanel");
        const bar = page.locator("#case-tabs");
        metrics.push(
          await bar.evaluate((el) => [el.offsetHeight, Math.round(el.getBoundingClientRect().bottom)]),
        );
        assert.ok(
          Math.abs((await panel.boundingBox()).y - metrics.at(-1)[1]) < 2,
          "Panel aligns below tab bar",
        );
        await page.evaluate(() => window.scrollBy(0, 270));
        await page.waitForTimeout(90);
        assert.ok(
          await bar.evaluate((e) => e.getBoundingClientRect().bottom < 2),
          slug + ": scroll hides tabs",
        );
        await page.evaluate(() => window.scrollBy(0, -195));
        await page.waitForTimeout(120);
        assert.ok(
          await bar.evaluate((e) => e.getBoundingClientRect().top > 0),
          slug + ": scroll restores tabs",
        );
      }
      assert.deepEqual(metrics[0], metrics[1], "Sanofi header and tabs");
      const scene = await center("[data-study=origin]");
      const transform = () =>
        scene
          .locator("img")
          .first()
          .evaluate((e) => getComputedStyle(e).transform);
      const first = await transform();
      await proof("sources");
      await page.evaluate(() => scrollBy(0, 140));
      await page.waitForTimeout(200);
      assert.notEqual(await transform(), first, "Parallax follows the page");
      await center("[data-study=glyphs]");
      await page.waitForTimeout(2100);
      await proof("glyphs");
      const change = async (id) => {
        await top();
        await page.locator("#" + id + "-tab").evaluate((e) => e.focus({ preventScroll: true }));
        await page.keyboard.press("Enter");
        await page.locator("#" + id + "-panel").waitFor();
        await page.waitForTimeout(450);
      };
      await change("materials");
      await center('[aria-label="Palette materials"]');
      await proof("palette");
      const pigment = page.getByRole("list", { name: "Palette materials" }).getByRole("button").first();
      await pigment.click();
      assert.equal(await pigment.getAttribute("aria-pressed"), "true");
      await pigment.click();
      assert.equal(await pigment.getAttribute("aria-pressed"), "false");
      const comp = await center("[data-study=composition]");
      await proof("composition");
      const a = await comp.screenshot();
      await page.waitForTimeout(1250);
      assert.notDeepEqual(await comp.screenshot(), a, "Label motifs change");
      const selector = comp.getByRole("combobox", { name: "motif" });
      const artwork = new Set();
      for (let i = 0; i < 7; i++) {
        await selector.selectOption(String(i));
        artwork.add(await comp.locator("svg[role=img] path").nth(1).getAttribute("d"));
      }
      assert.equal(artwork.size, 7, "Each agave has its own traced motif");
      await selector.selectOption("0");
      await page.waitForTimeout(1750);
      await proof("assembled");
      await change("bottle");
      await page.locator("[data-bottle=ready]").waitFor();
      await center("[data-bottle]");
      await proof("glass");
      await center("[data-study=pencil]");
      await proof("pencil");
      const profiles = await center("[data-study=profiles]");
      await proof("profiles");
      const study = profiles.locator("svg").first();
      const b = await study.screenshot();
      await profiles.getByRole("button", { name: "Study 4" }).click();
      await page.waitForTimeout(415);
      const during = await study.locator("path").nth(2).getAttribute("d");
      await proof("turn");
      assert.notDeepEqual(await study.screenshot(), b, "Study rotates and changes shape");
      await page.waitForTimeout(900);
      await proof("study4");
      assert.notEqual(
        await study.locator("path").nth(2).getAttribute("d"),
        during,
        "Profile moves through intermediate geometry",
      );
      assert.equal(
        await profiles.getByRole("button", { name: "Study 4" }).getAttribute("aria-pressed"),
        "true",
      );
      assert.equal(await profiles.getByRole("button").count(), 7);
      await change("launch");
      assert.doesNotMatch(await page.getByRole("tabpanel").innerText(), /booklet/i);
      await page.keyboard.press("Home");
      await page.locator("#introduction-panel").waitFor();
      assert.equal(new URL(page.url()).hash, "#introduction");
      await page.goBack();
      await page.locator("#bottle-panel").waitFor();
      assert.deepEqual(errors, []);
      console.log(width, metrics, "navigation, origin, composition, bottle studies and history passed");
      await page.close();
    }
  } finally {
    await browser.close();
  }
}
run().catch((e) => {
  console.error(e);
  process.exitCode = 1;
});
