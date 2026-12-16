/* eslint-disable @typescript-eslint/no-require-imports */
// Assemble the fixed camera plates, metallic ink passes and two independently
// animated regions. Pixels outside the foil must have zero alpha.
const sharp = require("sharp");
const path = require("node:path");
const assert = require("node:assert/strict");
const target = path.resolve(__dirname, "../../../public/assets/grulani/patio");
const source = process.argv[2];
const input = (name) => sharp(path.join(source, name + ".png"));
const output = (key) => path.join(target, key + ".webp");
const canvas = (width, height) => sharp({ create: { width, height, channels: 4, background: "#0000" } });
const disk = { left: 1700, top: 148, width: 688, height: 688 };
const print = { left: 1936, top: 484, width: 364, height: 454 };
const raw = { width: print.width, height: print.height, channels: 4 };

async function run() {
  const main = input("grpatio");
  await main
    .clone()
    .extract({ left: 0, top: 0, width: 1540, height: 1010 })
    .resize(1100)
    .webp({ quality: 90 })
    .toFile(output("tinte"));
  const mask = await input("mattemask").greyscale().blur(0.7).raw().toBuffer();
  const angles = [];
  for (let i = 0; i < 9; i++) {
    const img = i ? input("grluz" + i) : sharp(await main.clone().extract(disk).png().toBuffer());
    const rgba = await img.ensureAlpha().raw().toBuffer();
    assert.equal(rgba.length, mask.length * 4);
    for (let j = 0; j < mask.length; j++) rgba[4 * j + 3] = mask[j] < 6 ? 0 : mask[j];
    angles.push({
      input: rgba,
      raw: { width: 688, height: 688, channels: 4 },
      left: 688 * (i % 3),
      top: 688 * Math.floor(i / 3),
    });
  }
  await canvas(2064, 2064).composite(angles).webp({ quality: 91, effort: 5 }).toFile(output("hoja"));
  for (let i = 0; i < 7; i++) {
    const hero =
      i === 2
        ? main.clone()
        : sharp(
            await main
              .clone()
              .composite([
                {
                  input: await input("grt" + i)
                    .png()
                    .toBuffer(),
                  left: 1780,
                  top: 470,
                },
              ])
              .png()
              .toBuffer(),
          );
    await hero
      .clone()
      .webp({ quality: 93, effort: 5 })
      .toFile(output("mezcal-" + i));
    const base = await hero.extract(print).ensureAlpha().raw().toBuffer();
    const foil = await input("groro" + i)
      .ensureAlpha()
      .raw()
      .toBuffer();
    assert.equal(foil.length, base.length);
    for (let j = 0; j < foil.length; j += 4) {
      const delta = foil[j + 1] - base[j + 1];
      foil[j + 3] = Math.min(255, Math.max(0, (delta - 6) * 14));
    }
    await sharp(foil, { raw })
      .webp({ quality: 95, effort: 5 })
      .toFile(output("luz-" + i));
  }
  const frames = [];
  for (let i = 0; i < 17; i++)
    frames.push({
      input: await input("gragua" + i)
        .png()
        .toBuffer(),
      left: 0,
      top: i * 164,
    });
  await canvas(384, 2788).composite(frames).webp({ quality: 94, effort: 5 }).toFile(output("surface-2"));
}
run().catch((e) => {
  console.error(e);
  process.exitCode = 1;
});
