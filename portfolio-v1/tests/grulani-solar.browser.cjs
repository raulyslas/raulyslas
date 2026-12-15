/* eslint-disable @typescript-eslint/no-require-imports */
const assert = require("node:assert/strict");
const { chromium, webkit } = require("playwright");
const sharp = require("sharp");
const url = (process.env.PREVIEW_ORIGIN || "http://127.0.0.1:4145") + "/grulani/mezcal/v3/";
const proof = process.env.GRULANI_PROOF;
const safari = process.env.GRULANI_BROWSER === "webkit";
const sequence = ["Tobalá", "Espadín", "Coyote", "Jabalí", "Tepeztate", "Tobasiche", "Lumbre"];
async function check(browser, width) {
  const mobile = width < 600;
  const page = await browser.newPage({
    viewport: { width, height: mobile ? 844 : 930 },
    hasTouch: mobile,
    reducedMotion: "reduce",
  });
  page.setDefaultTimeout(15000);
  const errors = [];
  page.on("pageerror", (e) => errors.push(e.message));
  page.on("response", (r) => {
    if (r.status() >= 400) errors.push([r.status(), r.url()]);
  });
  const response = await page.goto(url);
  assert.equal(response.status(), 200, "The new Grulani experience is available in preview");
  await page.evaluate(() => document.fonts.ready);
  const cover = page.locator("#inicio");
  const light = cover.locator("canvas"),
    control = page.getByRole("slider");
  const button = (name) => page.getByRole("button", { name, exact: true });
  await cover.waitFor();
  assert.equal(await cover.locator("img").count(), 1, "The collection is a single optical scene");
  assert.equal(await page.evaluate(() => document.documentElement.scrollWidth), width);
  const hero = await cover.boundingBox();
  const photo = await cover.locator("img").boundingBox();
  assert.ok(
    photo.x + photo.width * 0.326 > 0 && photo.x + photo.width * 0.676 < width,
    "All three bottles fit",
  );
  assert.ok(photo.y + photo.height * 0.99 <= hero.height + 1, "The carved base is in frame");
  if (mobile)
    assert.ok((await control.boundingBox()).y >= photo.y + photo.height, "Light is below the carving");
  if (proof)
    await sharp(await page.screenshot())
      .webp({ quality: 93 })
      .toFile(proof + (mobile ? "/mobile.webp" : "/desktop.webp"));
  // Manual light remains operable with reduced motion, automatic light must stop.
  await control.press("End");
  await light.waitFor({ state: "visible" });
  const sample = () => light.evaluate((c) => c.toDataURL("image/png").slice(0, 250000));
  const right = await sample();
  await control.press("Home");
  await page.waitForFunction(
    (value) => document.querySelector("#inicio canvas").toDataURL("image/png").slice(0, 250000) !== value,
    right,
  );
  await control.evaluate((e) => e.blur());
  const left = await sample();
  const scroll = (y) => page.evaluate((y) => window.scrollTo({ top: y, behavior: "instant" }), y);
  await scroll(145);
  await page.waitForTimeout(280);
  assert.equal(left === (await sample()), true, "Gold is still when motion is reduced");
  await scroll(0);
  await page.emulateMedia({ reducedMotion: "no-preference" });
  await light.waitFor({ state: "visible" });
  await page.waitForTimeout(220);
  const first = await sample();
  await scroll(194);
  await page.waitForTimeout(650);
  assert.notEqual(first === (await sample()), true, "Scrolling relights the actual texture");
  await page.emulateMedia({ reducedMotion: "reduce" });
  await scroll(0);
  if (mobile) {
    await button("Menú").tap();
    await page.getByRole("dialog").waitFor();
    await page.keyboard.press("Escape");
    await page.getByRole("dialog").waitFor({ state: "hidden" });
  }
  await button("English").click();
  await page.getByRole("heading", { name: "Five generations. One place." }).waitFor();
  assert.equal(await page.evaluate(() => document.documentElement.lang), "en");
  await button("Español").click();
  await page.getByRole("link", { name: "Explorar mezcales" }).click();
  const list = page.getByRole("group", { name: "Elegir un mezcal" }).getByRole("button");
  assert.deepEqual(await list.allTextContents(), sequence, "Match the physical order in the gallery");
  const frame = page.locator("[data-vessel=ready] canvas");
  await list.nth(3).scrollIntoViewIfNeeded();
  await frame.waitFor();
  await button("Girar a la izquierda").click();
  await button("Separar la base").click();
  await button("Apoyar botella").waitFor();
  await page.waitForTimeout(430);
  const keeper = await frame.elementHandle();
  const position = () =>
    frame.evaluate((c) => {
      const r = c.getBoundingClientRect();
      return [r.x, r.y + scrollY, r.width, r.height].map(Math.round);
    });
  const fixed = await position();
  const cap = async () =>
    sharp(await frame.screenshot())
      .extract({ left: 0, top: 0, width: fixed[2] - 1, height: Math.floor(fixed[3] * 0.18) })
      .removeAlpha()
      .raw()
      .toBuffer();
  const before = await cap();
  for (const name of [...sequence, "Jabalí"]) {
    await button(name).click();
    await page.locator('[data-vessel=ready] canvas[aria-label^="' + name + '"]').waitFor();
    assert.ok(await keeper.evaluate((canvas) => canvas.isConnected));
    assert.equal(await button("Apoyar botella").getAttribute("aria-pressed"), "true");
    assert.deepEqual(await position(), fixed, "Changing variety keeps the camera fixed");
    if (!safari) assert.ok(before.equals(await cap()), "Rotation and stopper preserved on " + name);
  }
  await button("Reiniciar").click();
  await button("Ver dorso").click();
  await button("Frente").click();
  await button("Mezcal anterior").click();
  await page.locator("#coleccion h3").getByText("Coyote").waitFor();
  await button("Mezcal siguiente").click();
  await page.locator("#coleccion h3").getByText("Jabalí").waitFor();
  for (const chapter of ["botella", "proceso"]) {
    const section = page.locator("#" + chapter);
    for (const toggle of await section.getByRole("button").all()) {
      if ((await toggle.getAttribute("aria-expanded")) !== "true") await toggle.click();
      assert.equal(await toggle.getAttribute("aria-expanded"), "true");
      await section.locator("figure img").evaluate((e) => e.decode());
      await page.locator("#" + (await toggle.getAttribute("aria-controls"))).waitFor();
    }
    await section.getByRole("button").first().click();
  }
  await button("Pedir el catálogo").click();
  await page.getByRole("dialog").getByRole("textbox", { name: "Nombre" }).waitFor();
  await page.keyboard.press("Escape");
  await page.getByRole("dialog").waitFor({ state: "hidden" });
  await page.evaluate(async () =>
    Promise.all(
      [...document.images].map((img) => {
        img.loading = "eager";
        return img.decode();
      }),
    ),
  );
  await page.addScriptTag({ path: require.resolve("axe-core/axe.min.js") });
  const audit = await page.evaluate(async () =>
    (
      await window.axe.run(document, {
        runOnly: { type: "tag", values: ["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "best-practice"] },
      })
    ).violations.map((v) => [v.id, v.nodes.map((n) => [n.target, n.failureSummary])]),
  );
  assert.deepEqual(audit, []);
  assert.deepEqual(errors, []);
  console.log(
    safari ? "WebKit" : "Chrome",
    width,
    "cover, light, reduced motion, navigation, ES/EN, seven lifted bottles, materials, process, catalogue and axe passed",
  );
  await page.close();
}
async function run() {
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
