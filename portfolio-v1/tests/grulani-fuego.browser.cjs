/* eslint-disable @typescript-eslint/no-require-imports */
const { chromium } = require("playwright");
const assert = require("node:assert/strict");
const sharp = require("sharp");
const origin = process.env.PREVIEW_ORIGIN || "http://127.0.0.1:4145";
async function check(browser, width) {
  const page = await browser.newPage({
    viewport: { width, height: width < 600 ? 844 : 920 },
    reducedMotion: "reduce",
  });
  const errors = [];
  page.on("pageerror", (e) => errors.push(e.message));
  page.on("response", (r) => {
    if (r.status() >= 400) errors.push(r.url());
  });
  const response = await page.goto(origin + "/grulani/mezcal/v2/");
  assert.equal(response.status(), 200, "Archived Grulani interpretation is available");
  await page.evaluate(() => document.fonts.ready);
  assert.ok(
    await page.evaluate(() =>
      getComputedStyle(document.querySelector("main h2")).fontFamily.includes("Galano"),
    ),
  );
  for (const id of ["grulani", "tradicion", "leyenda", "zapoteca", "raices", "contacto"])
    await page.locator("#" + id).waitFor();
  assert.equal(await page.evaluate(() => document.documentElement.scrollWidth), width);

  const mobile = width < 600;
  const frame = page.locator("[data-vessel=ready] canvas");
  const button = (name) => page.getByRole("button", { name, exact: true });
  if (mobile) await button("Menú").click();
  await button("El Mezcal").click();
  await page.getByRole("dialog").waitFor();
  await page.keyboard.press("Escape");
  await button("English").click();
  await page.getByRole("heading", { name: "A new tradition." }).waitFor();
  if (mobile) await button("Menu").click();
  await button("Grulani Community").click();
  await button("Close").click();
  await button("Español").click();
  await page.getByRole("link", { name: "Ir al catálogo" }).click();
  await frame.waitFor();
  await page.evaluate(() => document.fonts.ready);
  await page.waitForTimeout(330);
  await button("Girar a la izquierda").click();
  await button("Separar la base").click();
  await button("Apoyar botella").waitFor();
  const stable = await frame.boundingBox();
  const keeper = await frame.elementHandle();
  const base = await frame.screenshot();
  const upper = async (shot) =>
    sharp(shot)
      .extract({
        left: 0,
        top: 0,
        width: Math.floor(stable.width),
        height: Math.floor(stable.height * 0.185),
      })
      .removeAlpha()
      .raw()
      .toBuffer();
  const cap = await upper(base);
  for (const name of ["Espadín", "Coyote", "Tepeztate", "Lumbre", "Tobalá", "Tobasiche", "Jabalí"]) {
    await button(name).click();
    await frame.waitFor();
    await page.locator('[data-vessel=ready] canvas[aria-label^="' + name + '"]').waitFor();
    assert.ok(await keeper.evaluate((canvas) => canvas.isConnected), "Preserve the live canvas");
    assert.equal(await button("Apoyar botella").getAttribute("aria-pressed"), "true");
    const next = await frame.boundingBox();
    assert.equal(next.y, stable.y, "Changing labels must not move the bottle");
    assert.equal(next.x, stable.x);
    const shot = await frame.screenshot();
    assert.ok(cap.equals(await upper(shot)), "Stopper retained its pose on " + name);
    if (name === "Espadín") assert.ok(!base.equals(shot), "Ink changed");
  }
  await button("Reiniciar").click();
  await page.addScriptTag({ path: require.resolve("axe-core/axe.min.js") });
  const audit = await page.evaluate(async () =>
    (
      await window.axe.run(document, {
        runOnly: { type: "tag", values: ["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "best-practice"] },
      })
    ).violations.map((v) => [v.id, v.nodes.map((n) => n.target)]),
  );
  assert.deepEqual(audit, []);
  const logo = page.locator("h1 [data-foil]");
  await page.evaluate(() => scrollTo(0, 0));
  const readGold = async () => {
    await page.waitForTimeout(200);
    return sharp(await logo.screenshot())
      .raw()
      .toBuffer();
  };
  const still = await readGold();
  await page.evaluate(() => scrollBy(0, 140));
  assert.ok(still.equals(await readGold()), "Reduced motion keeps gold still");
  await page.emulateMedia({ reducedMotion: "no-preference" });
  await page.evaluate(() => scrollTo({ top: 0, behavior: "instant" }));
  await page.waitForTimeout(150);
  const gold = await readGold();
  await page.evaluate(() => scrollBy({ top: 160, behavior: "instant" }));
  await page.waitForTimeout(150);
  const reflected = await readGold();
  assert.ok(
    gold.filter((v, i) => Math.abs(v - reflected[i]) > 6).length > gold.length * 0.04,
    "Foil responds to scroll",
  );
  console.log(
    width,
    "Galano, chapters, ES/EN, gold light, reduced motion, lifted label changes and axe passed",
  );
  assert.deepEqual(errors, []);
  await page.close();
}
async function run() {
  const browser = await chromium.launch({
    executablePath: process.env.CHROME,
    args: ["--enable-unsafe-swiftshader"],
  });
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
