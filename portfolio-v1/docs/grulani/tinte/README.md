# Grulani · single bottle courtyard

The cover uses a fixed Blender camera and stationary sunlight. Each variety uses its actual Grulani label from the existing [packed collection](../cantera/siete.blend). The [materials script](../oficio/oficio.py) can now also be imported without starting its final render loop. The other website versions do not load these new layers.

## Materials

* [Dark Rock 02](https://polyhaven.com/a/dark_rock_02) and [Rock 04](https://polyhaven.com/a/rock_04) from Poly Haven supply colour, fractured surfaces, roughness and mineral grain. The blocks have separate chipped edges and displaced geometry. The rear stair has a grana wash.
* [Paper 002](https://ambientcg.com/view?id=Paper002) from ambientCG supplies the base paper colour and relief. The dye is a separate shader over the fibres, mixed with the paper in the Grulani archive.
* [Fingerprints 009](https://ambientcg.com/view?id=Fingerprints009) from ambientCG contributes a small variation in exterior glass roughness only. The glass, fill boundary, thickness, wood and paper stock reuse the previous Grulani studio materials.
* The disc uses the existing Grulani gold leaf texture. Nine reflections from a linked softbox are clipped by a camera matte. The label has an isolated metallic ink pass for each die cut. The background and cast shadows remain on the stationary plate.

These external textures are CC0. The [manifest](materials.json) pins the original downloads by SHA-256. No remote texture service is contacted by the site.

## Offline rebuild from portfolio-v1

Use Blender 5.2.1, Python 3 and the project installation of sharp. Set METAL=0 for a CPU render. The folders below keep the external maps and intermediate PNGs outside the public directory.

```sh
set -eu
D="$PWD/docs/grulani"
export OUT="$(mktemp -d)"
export MATERIALS="$OUT/materials"
export PYTHONDONTWRITEBYTECODE=1
python3 "$D/tinte/fetch.py" "$MATERIALS"
BLENDER="/Applications/Blender.app/Contents/MacOS/Blender"
render_courtyard() {
  MODE="$1" TAG="$2" SIZE=2880 SPP="$3" "$BLENDER" -b "$D/cantera/siete.blend" -t 7 \
    --python-exit-code 1 --python "$D/tinte/patio.py"
}
render_courtyard full gr 48
render_courtyard liquid gr 38
render_courtyard matte matte 12
node "$D/tinte/export.cjs" "$OUT"
```

For a quick preview, use MODE=preview with SIZE=1440 and SPP=12. The production crops use the full 2880 × 1285 camera coordinates. Bump the revision in Surface.tsx if a new render replaces these images.

## Motion and browser checks

The rim and meniscus use seventeen Cycles states spaced 0.48 mm apart. The existing damped motion model uses acceleration and braking to drive the amplitude and lets the liquid settle at constant speed. This approximates a surface wave. It does not solve the full volume of fluid in real time. The foil samples the scroll position separately. Motion reduction skips both atlases as well as the metallic label overlay.

With PREVIEW_ORIGIN pointing to the gated local export and CHROME pointing to Chrome, run the following from portfolio-v1.

```sh
node tests/grulani-tinte.browser.cjs
GRULANI_BROWSER=webkit node tests/grulani-tinte.browser.cjs
node tests/grulani-inertia.browser.cjs
node tests/grulani-mezcal.browser.cjs
```

The cover check samples the unprinted glass, gold and plinth and checks the negative space next to the headline. It checks that the highlight moves across the disc with no pixels over the stopper or the shadow outside it. The inertia check compares frames after braking while keeping the metal ink at a fixed exposure. The comparisons below put the previous revision on the left.

[Desktop comparison](1440-comparacion.webp) · [Phone comparison](390-comparacion.webp) · [Scroll](scroll.mp4) · [Detail](detalle.mp4)
