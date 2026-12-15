/* eslint-disable @typescript-eslint/no-require-imports */
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const sharp = require("sharp");
const { chromium, webkit } = require("playwright");
const safari = process.env.GRULANI_BROWSER === "webkit";
const url = (process.env.PREVIEW_ORIGIN || "http://127.0.0.1:4145") + "/grulani/mezcal/v4/";
const proof = process.env.GRULANI_PROOF;
const normal = (s) => s.replace(/\s+/gu, " ").trim();
const sources = path.join(__dirname, "../docs/grulani/muse");
const archive = normal(fs.readFileSync(path.join(sources, "archivo.txt"), "utf8"));
const interfaceCopy = require("../app/grulani/mezcal/v4/muse.json");
function sourced(value) {
  if (typeof value === "string")
    assert.ok(archive.includes(normal(value)), "Text absent from Muse: " + value);
  else Object.values(value).forEach(sourced);
}
async function check(browser, width) {
  const mobile = width < 600;
  const page = await browser.newPage({
    viewport: { width, height: mobile ? 844 : 930 },
    hasTouch: mobile,
    reducedMotion: "reduce",
  });
  page.setDefaultTimeout(13000);
  const errors = [];
  page.on("pageerror", (error) => errors.push(error.message));
  page.on("response", (response) => {
    if (response.status() >= 400) errors.push([response.url(), response.status()]);
  });
  const response = await page.goto(url);
  assert.equal(response.status(), 200, "Print interpretation opens in the review export");
  await page.evaluate(() => document.fonts.ready);
  const button = (name) => page.getByRole("button", { name, exact: true });
  const text = async () => normal(await page.locator("body").innerText());
  const top = () => page.evaluate(() => scrollTo({ top: 0, behavior: "instant" }));
  const cover = page.locator("#grulani");
  const foil = cover.locator("canvas").last();
  const mark = () => foil.evaluate((canvas) => canvas.toDataURL());
  await page.waitForTimeout(380);
  const first = await mark();
  await page.evaluate(() => scrollTo(0, 120));
  await page.waitForTimeout(130);
  assert.ok(first === (await mark()), "Reduced motion keeps gold still");
  await top();
  for (const lang of ["es", "en"]) {
    const en = lang === "en";
    if (en) await button("ENGLISH").click();
    const claim = en ? "Contemporary legend" : "Leyenda Contemporánea.";
    await page.getByRole("heading", { level: 1, name: claim, exact: true }).waitFor();
    await page
      .getByRole("heading", {
        level: 2,
        name: en ? "A new tradition" : "Una nueva tradición.",
        exact: true,
      })
      .waitFor();
    assert.ok(!/boca de fuego/i.test(await text()));
    assert.ok(
      await page.evaluate(() =>
        [...document.querySelectorAll("h1,h2,h3")].every((e) =>
          getComputedStyle(e).fontFamily.includes("Galano"),
        ),
      ),
      "Use Grulani's Galano for headings",
    );
    assert.equal(await page.evaluate(() => document.documentElement.scrollWidth), width);
    assert.equal(await page.evaluate(() => document.documentElement.lang), lang);
    const poster = page.locator("#claim");
    assert.ok(
      await poster.evaluate((el) => el.scrollWidth <= el.clientWidth + 1),
      "Headline inside column",
    );
    const clip = await page
      .locator("#grulani picture")
      .evaluate((el) => getComputedStyle(el.parentElement).clipPath);
    assert.ok(clip.startsWith("polygon") && clip.split(",").length >= 10, "Stepped photograph");
    if (proof)
      await sharp(await page.screenshot())
        .webp({ quality: 93 })
        .toFile(path.join(proof, width + "-" + lang + ".webp"));
    let visible = await text();
    visible += " " + (await page.locator("header>a").getAttribute("aria-label"));
    if (mobile) {
      await button(en ? "Menu" : "Menú").tap();
      visible += " " + normal(await page.getByRole("dialog").innerText());
    }
    // Muse splits sentences across separate <p> elements. Compare the entire
    // contents of every public block. Only responsive white space may change.
    const source = fs
      .readFileSync(path.join(sources, lang + ".txt"), "utf8")
      .trim()
      .split("\n\n");
    const inactive = en ? [26, 27, 28, 29, 30, 31, 32, 55, 56, 57] : [61, 62, 63];
    const blocks = source.filter((_, i) => !inactive.includes(i));
    assert.equal(blocks.length, en ? 54 : 68);
    assert.deepEqual(
      blocks.filter((line) => !visible.includes(normal(line))),
      [],
      "Visible original " + lang + " copy",
    );
    console.log(width, lang, blocks.length, "original blocks match");
    await button(en ? "Mezcal" : "El Mezcal").click();
    const panel = page.getByRole("dialog");
    await panel.getByRole("heading", { name: en ? "Mezcal." : "El Mezcal.", exact: true }).waitFor();
    await panel.locator("summary").first().click();
    await page.keyboard.press("Escape");
    await panel.waitFor({ state: "hidden" });
    await top();
  }
  await button("ESPAÑOL").click();
  await page.getByRole("link", { name: "ir al catálogo", exact: true }).click();
  const frame = page.locator("[data-vessel=ready] canvas");
  await frame.waitFor();
  await button("Girar a la izquierda").click();
  await button("Separar la base").click();
  await button("Apoyar botella").waitFor();
  const position = () =>
    frame.evaluate((c) => {
      const box = c.getBoundingClientRect();
      return [box.x, box.y + scrollY, box.width, box.height].map(Math.round);
    });
  const state = await position();
  for (const name of ["tobalá", "espadín", "coyote", "tepeztate", "tobasiche", "lumbre", "jabalí"]) {
    await button(name).click();
    await page
      .locator(
        '[data-vessel=ready] canvas[aria-label^="' + name.charAt(0).toUpperCase() + name.slice(1) + '"]',
      )
      .waitFor();
    assert.deepEqual(await position(), state);
    assert.equal(await button("Apoyar botella").getAttribute("aria-pressed"), "true");
  }
  await button("Reiniciar").click();
  await page.evaluate(async () =>
    Promise.all(
      [...document.images].map((img) => {
        img.loading = "eager";
        return img.decode();
      }),
    ),
  );
  await top();
  await page.waitForTimeout(330);
  if (proof)
    await sharp(await page.screenshot({ fullPage: true }))
      .resize(mobile ? 390 : 980)
      .webp({ quality: 90 })
      .toFile(path.join(proof, width + "-full.webp"));
  await page.addScriptTag({ path: require.resolve("axe-core/axe.min.js") });
  const audit = await page.evaluate(async () =>
    (
      await window.axe.run(document, {
        runOnly: { type: "tag", values: ["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "best-practice"] },
      })
    ).violations.map((v) => [v.id, v.nodes.map((n) => [n.target, n.failureSummary])]),
  );
  assert.deepEqual(audit, []);
  await page.emulateMedia({ reducedMotion: "no-preference" });
  const still = await mark();
  await page.evaluate(() => scrollTo({ top: 154, behavior: "instant" }));
  await page.waitForTimeout(240);
  assert.ok(still !== (await mark()), "Gold reflects while scrolling");
  assert.deepEqual(errors, []);
  console.log(width, "navigation, camera, foil, motion preference, axe passed");
  await page.close();
}
async function run() {
  sourced(interfaceCopy);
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
