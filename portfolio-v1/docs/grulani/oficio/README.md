# Grulani V3 · product lighting

The source is the existing [courtyard](../cantera/altar.blend) and [lineup](../cantera/siete.blend), the [gold texture](../../../public/assets/grulani/imprenta/oro.webp) and [oficio.py](oficio.py). Run the script on freshly opened scenes. It leaves the packed originals intact. The bottles use their existing label artwork, proportions and separate wood, cork and seal parts. This is a reconstruction based on the Grulani product references.

1. Give each vessel a different glass profile, interior wall and fill line. Seat the meniscus on the wet side of the glass, varying the optical interface above and below it. Fit the paper to each exterior surface.
2. Vary the grain at each wood turning and soften the foot edges. Separate the rough paper, printed ink and reflective foil. Light the row on the same stone as the landing.
3. Frame the front label in focus. A translucent card behind the last row moderates the amber cast of the disc in transmission. Moving sunlight casts the shadows. Each of the nine light positions uses the same camera, geometry and seed. The browser blends complete exposures. There is no live fluid simulation in these two scenes.

## Rebuild from portfolio-v1

Use Blender 5.2.1 with Cycles. On macOS the script selects Metal by default. Set METAL=0 to use the CPU. The output folder is separate so that all ten PNGs can be inspected before replacing the WebP files.

```sh
export OUT="$(mktemp -d)"
BLENDER="/Applications/Blender.app/Contents/MacOS/Blender"
for scene in altar siete; do
  "$BLENDER" -b "docs/grulani/cantera/$scene.blend" -t 7 \
    --python-exit-code 1 --python docs/grulani/oficio/oficio.py || exit 1
done
node docs/grulani/oficio/export.cjs "$OUT"
```

For a quick single exposure, set SEQ=1, SIZE=920 and SPP=8 on the Blender command only. The full export checks the original dimensions before writing. Bump the shared courtyardImage revision in app/grulani/mezcal/v3/Light.tsx when changing the set.

## Check against the running gated preview

From portfolio-v1, set CHROME to the Chrome executable and PREVIEW_ORIGIN to the local origin. Run each check again with GRULANI_BROWSER=webkit for WebKit. Set GRULANI_PROOF to a writable folder to keep screenshots.

```sh
node tests/grulani-portada.browser.cjs
node tests/grulani-cantera.browser.cjs
node tests/grulani-solar.browser.cjs
```

The cover test samples an unprinted area of the central bottle and an adjacent patch of the gold disc in the decoded poster. It protects against a return to the amber cast. The masonry test compares the cast shadows at the two ends of the light slider. Both are regression checks. Judging the materials requires a visual review of the stills and the sweep.
