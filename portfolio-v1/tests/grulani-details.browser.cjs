// Run against a built preview. Inspect the vertices sent to WebGL as well as
// the rendered views, so a painted imitation cannot pass as a physical cut.
/* eslint-disable @typescript-eslint/no-require-imports */
const assert = require("node:assert/strict");
const { chromium } = require("playwright");

// Look inside the blue arch of Espadín. Glass intersecting the printed
// emblem leaves a white slash through the foil, especially at the shoulder.
async function checkArch(png) {
  const {
    data,
    info: { width, height },
  } = await require("sharp")(png).removeAlpha().raw().toBuffer({ resolveWithObject: true });
  for (let y = 0; y < height * 0.2; y++) {
    const blue = [];
    for (let x = 0; x < width / 2; x++) {
      const i = 3 * (y * width + x);
      if (data[i + 2] > 90 && data[i + 2] - data[i] > 42 && data[i] < 105) blue.push(x);
    }
    if (blue.length < height * 0.026) continue;
    const center = Math.round((blue[0] + blue[blue.length - 1]) / 2);
    let leaks = 0;
    for (let j = Math.round(0.01 * height); j < height * 0.046; j++) {
      for (let x = center - Math.round(height * 0.007); x <= center + height * 0.007; x++) {
        const i = 3 * ((y + j) * width + x);
        if (data[i] > 190 && data[i + 1] > 190 && data[i + 2] > 190) leaks++;
      }
    }
    assert.ok(leaks < 4, "Glass showing through the Espadín emblem: " + leaks + " bright pixels");
    return;
  }
  assert.fail("Missing blue arch on Espadín");
}

async function check(browser, width) {
  const page = await browser.newPage({
    viewport: { width, height: width === 390 ? 844 : 960 },
    deviceScaleFactor: 2,
    reducedMotion: "reduce",
  });
  const errors = [];
  page.on("pageerror", (e) => errors.push(e.message));
  page.on("console", (e) => {
    if (e.type() === "error") errors.push(e.text());
  });
  await page.addInitScript(() => {
    const proto = WebGL2RenderingContext.prototype;
    const upload = proto.bufferData;
    const measures = (window.bottleCuts = { walls: 0, upper: 0, lower: 0, arc: 0 });
    proto.bufferData = function (target, values, ...args) {
      if (target === this.ARRAY_BUFFER && values instanceof Float32Array && values.length % 3 === 0) {
        const depths = new Map();
        const points = [];
        for (let i = 0; i < values.length; i += 3) {
          const x = values[i],
            y = values[i + 1],
            z = values[i + 2];
          if (y > 195 && Math.hypot(x, z) < 11) {
            const key = x.toFixed(2) + "," + z.toFixed(2);
            if (Math.abs(depths.get(key) - y) > 0.25) measures.walls++;
            depths.set(key, y);
          }
          points.push([x, y, z]);
        }
        // Exclude the glass body, the stopper, the shadows and the foot.
        if (points.every(([, y]) => y > 27 && y < 140)) {
          for (const [x, y, z] of points) {
            if (z > 30 && x < -2.8 && y > 118) measures.upper++;
            if (z > 30 && x < -2.8 && y < 40) measures.lower++;
            if (x > 60 && y > 127) measures.arc++;
          }
        }
      }
      return upload.call(this, target, values, ...args);
    };
  });
  const origin = process.env.PREVIEW_ORIGIN || "http://localhost:4137";
  await page.goto(origin + "/grulani/#bottle");
  const viewer = page.locator("[data-bottle=ready]");
  await viewer.waitFor({ timeout: 20000 });
  await viewer.evaluate((e) => e.scrollIntoView({ block: "center" }));
  const canvas = viewer.locator("canvas");
  async function shot(name) {
    await page.evaluate(
      () => new Promise((resolve) => requestAnimationFrame(() => requestAnimationFrame(resolve))),
    );
    const dir = process.env.GRULANI_PROOF;
    return canvas.screenshot({ path: dir ? dir + "/" + width + "-" + name + ".png" : undefined });
  }
  await shot("front");
  const cuts = await page.evaluate(() => window.bottleCuts);
  console.log(width, cuts);
  assert.ok(
    cuts.walls > 50 && cuts.upper > 12 && cuts.lower > 12 && cuts.arc > 12,
    "The cap needs recessed walls and the label needs two circular corners and a raised side arch",
  );
  const button = (name) => viewer.getByRole("button", { name, exact: true });
  await button("Zoom in").click();
  await canvas.press("ArrowDown");
  await shot("die-cut");
  await canvas.press("ArrowLeft");
  await canvas.press("ArrowLeft");
  await shot("arch");
  await button("Reset view").click();
  await button("Back label").click();
  await checkArch(await shot("reverse-1"));
  const picker = viewer.getByRole("combobox", { name: "agave" });
  for (let i = 1; i < 7; i++) {
    await picker.selectOption(String(i));
    await page.waitForFunction(
      (value) => document.querySelector('[aria-label="agave"]').value === value,
      String(i),
    );
    await shot("reverse-" + (i + 1));
  }
  assert.equal(
    await page.evaluate(
      () =>
        new Set(
          performance
            .getEntriesByType("resource")
            .filter((r) => /\/wrap-[1-7]\.webp/.test(r.name))
            .map((r) => r.name),
        ).size,
    ),
    7,
  );
  await button("View stopper").click();
  const top = await shot("stopper");
  await canvas.press("ArrowRight");
  await canvas.press("ArrowDown");
  assert.notDeepEqual(await shot("incision"), top, "The close-up should turn with the bottle");
  await button("View bottle").click();
  await button("Lift bottle").click();
  await button("View stopper").click();
  await shot("raised-stopper");
  await button("Reset view").click();
  await button("View stopper").waitFor();
  await button("Lift bottle").waitFor();
  assert.deepEqual(errors, []);
  await page.close();
}

(async () => {
  const browser = await chromium.launch({
    executablePath: process.env.CHROME || undefined,
    args: ["--enable-unsafe-swiftshader"],
  });
  try {
    for (const w of [1440, 390]) await check(browser, w);
  } finally {
    await browser.close();
  }
})().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
