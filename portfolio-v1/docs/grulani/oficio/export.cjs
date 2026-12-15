/* eslint-disable @typescript-eslint/no-require-imports */
// Convert a completed Cycles set after rendering into a temporary directory.
const sharp = require("sharp");
const path = require("node:path");
const fs = require("node:fs/promises");
const assert = require("node:assert/strict");
const target = path.resolve(__dirname, "../../../public/assets/grulani/solar");

async function exportSet(source) {
  assert.ok(source, "Pass the folder of rendered PNGs");
  const frames = Array.from({ length: 9 }, (_, i) => ({
    file: "toma" + i + ".png",
    name: i === 1 ? "patio" : "luz-" + i,
  }));
  frames.push({ file: "grupo1.png", name: "siete" });
  for (const { file, name } of frames) {
    const { width, height } = await sharp(path.join(source, file)).metadata();
    const expected = name === "siete" ? [3024, 1249] : [2576, 1400];
    assert.deepEqual([width, height], expected, "Unexpected size for " + file);
  }
  await fs.mkdir(path.join(target, "small"), { recursive: true });
  for (const { file, name } of frames) {
    const image = sharp(path.join(source, file));
    const key = name + ".webp";
    const options = { quality: name === "patio" || name === "siete" ? 92 : 87, effort: 5 };
    if (name !== "siete")
      await image.clone().resize(1656).webp(options).toFile(path.join(target, "small", key));
    await image.webp(options).toFile(path.join(target, key));
  }
}

exportSet(process.argv[2]).catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
