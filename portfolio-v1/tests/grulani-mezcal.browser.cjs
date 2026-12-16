/* eslint-disable @typescript-eslint/no-require-imports */
// Run against the exported brand site. Requires Playwright and axe-core.
const assert = require("node:assert/strict");
const { chromium } = require("playwright");
const origin = process.env.PREVIEW_ORIGIN || "http://127.0.0.1:4145";
const url = origin + "/grulani/mezcal/";
const names = ["Jabalí", "Espadín", "Coyote", "Tepeztate", "Lumbre", "Tobalá", "Tobasiche"];
async function check(browser, width) {
  const mobile = width < 500;
  const page = await browser.newPage({
    viewport: { width, height: mobile ? 844 : 940 },
    reducedMotion: "reduce",
    hasTouch: mobile,
  });
  page.setDefaultTimeout(14500);
  const errors = [];
  page.on("pageerror", (e) => errors.push(e.message));
  page.on("response", (r) => {
    if (r.status() >= 400) errors.push(r.url());
  });
  const response = await page.goto(url);
  assert.equal(response.status(), 200, "Grulani brand site should be available on the gated build");
  const heading = page.getByRole("heading", { level: 1, name: /Leyenda Contemporánea/i });
  await heading.waitFor();
  await page.evaluate(() => document.fonts.ready);
  const shot = async (n) => {
    if (process.env.GRULANI_PROOF)
      await page.screenshot({ path: process.env.GRULANI_PROOF + "/" + width + "-" + n + ".png" });
  };
  const layout = async () =>
    assert.ok(
      await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth),
      "No horizontal overflow",
    );
  const button = (name) => page.getByRole("button", { name, exact: true });
  const cover = page.locator("#inicio");
  const canvas = page.locator("[data-vessel=ready] canvas");
  await layout();
  await shot("portada");
  assert.equal(
    await cover.locator("img[aria-hidden]").count(),
    0,
    "Do not request the second exposure for reduced motion",
  );
  await page.keyboard.press("Tab");
  assert.equal(await page.locator(":focus").getAttribute("href"), "#contenido");
  await button("Switch to English").click();
  await button("Next mezcal").click();
  await cover.locator('img[alt*="Espadín"]').waitFor();
  await button("Cambiar a español").click();
  assert.equal(await page.locator("html").getAttribute("lang"), "es");
  if (mobile) {
    await button("Abrir menú").click();
    await page.getByRole("dialog").waitFor();
    await page.keyboard.press("Escape");
    await button("Abrir menú").click();
    await page.getByRole("dialog").getByRole("link", { name: "Mezcales", exact: true }).click();
    await page.getByRole("dialog").waitFor({ state: "hidden" });
  } else await page.getByRole("link", { name: "Explorar los mezcales" }).click();
  await page.waitForURL(/#mezcales$/);
  await canvas.waitFor();
  assert.match(await canvas.getAttribute("aria-label"), /Espadín/);
  await page.addScriptTag({ path: require.resolve("axe-core/axe.min.js") });
  const audit = await page.evaluate(async () => {
    const report = await window.axe.run(document, {
      runOnly: {
        type: "tag",
        values: ["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa", "best-practice"],
      },
    });
    return report.violations.map((v) => [v.id, v.nodes.map((n) => n.target)]);
  });
  assert.deepEqual(audit, [], "Automated accessibility checks");
  for (const name of names) {
    await button(name).click();
    await canvas.waitFor();
    await page.locator('#inicio img[alt*="' + name + '"]').waitFor();
    assert.match(await canvas.getAttribute("aria-label"), new RegExp(name));
    assert.equal(await button(name).getAttribute("aria-pressed"), "true");
    await layout();
  }
  await button("Jabalí").click();
  await canvas.waitFor();
  await canvas.evaluate((e) => e.scrollIntoView({ block: "center" }));
  await page.waitForTimeout(300);
  const initial = await canvas.screenshot();
  await canvas.press("ArrowRight");
  assert.notDeepEqual(await canvas.screenshot(), initial, "Keyboard turn");
  await button("Ver dorso").click();
  await button("Frente").waitFor();
  await button("Separar la base").click();
  await button("Apoyar botella").waitFor();
  await shot("base");
  await button("Reiniciar").click();
  await button("Separar la base").waitFor();
  for (const [id, count] of [
    ["zapoteca", 4],
    ["proceso", 5],
  ]) {
    const part = page.locator("#" + id);
    const buttons = part.locator("button");
    assert.equal(await buttons.count(), count);
    const images = new Set();
    for (let i = 0; i < count; i++) {
      if (i) await buttons.nth(i).click();
      const picture = part.locator("img");
      await picture.scrollIntoViewIfNeeded();
      await picture.evaluate((e) => e.decode());
      images.add(await picture.getAttribute("src"));
      assert.equal(await part.locator("button[aria-expanded=true]").count(), 1);
      if (i === 2) await shot(id);
    }
    assert.equal(images.size, count);
    await buttons.last().click();
    assert.equal(await part.locator("button[aria-expanded=true]").count(), 0);
  }
  assert.equal(
    await page.locator("#contacto a[href^=mailto]").getAttribute("href"),
    "mailto:hola@grulani.com",
  );
  await layout();
  assert.deepEqual(errors, []);
  console.log(
    width,
    "ES/EN, reduced motion, navigation, 7 varieties, bottle controls, 4 materials, 5 stages, contact and axe passed",
  );
  await page.close();
}
async function run() {
  const browser = await chromium.launch({
    executablePath: process.env.CHROME,
    args: ["--enable-unsafe-swiftshader"],
  });
  try {
    for (const width of [1440, 390]) await check(browser, width);
    const page = await browser.newPage({ viewport: { width: 320, height: 680 } });
    await page.addInitScript(() => {
      const original = HTMLCanvasElement.prototype.getContext;
      HTMLCanvasElement.prototype.getContext = function (type, ...args) {
        if (type === "webgl2") return null;
        return original.call(this, type, ...args);
      };
    });
    await page.goto(url);
    await page.evaluate(() => document.fonts.ready);
    const header = await page.locator("header").boundingBox(),
      title = await page.locator("h1").boundingBox();
    assert.ok(title.y > header.height, "Heading clears navigation on a small screen");
    const light = page.locator("#inicio img[aria-hidden]");
    await light.evaluate((e) => e.decode());
    await page.mouse.move(232, 450);
    await page.waitForFunction(
      () => Number(getComputedStyle(document.querySelector("#inicio img[aria-hidden]")).opacity) > 0.6,
    );
    // Sample halfway through the cover. An instant jump can skip the parallax entirely.
    await page.evaluate(() => window.scrollTo({ top: 300, behavior: "instant" }));
    await page.waitForFunction(
      () => new DOMMatrix(getComputedStyle(document.querySelector("#inicio img")).transform).a > 1.03,
    );
    await page.locator("#mezcales").scrollIntoViewIfNeeded();
    await page.locator("[data-vessel=still] img").evaluate((e) => e.decode());
    await page.goto(origin + "/grulani/#launch");
    const link = page.getByRole("link", { name: /Explore the new Grulani website/ });
    await link.click();
    await page.waitForURL(url);
    console.log("320px, lighting, parallax, WebGL fallback and portfolio entry passed");
  } finally {
    await browser.close();
  }
}
run().catch((e) => {
  console.error(e);
  process.exitCode = 1;
});
