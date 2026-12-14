# Grulani · first draft for review

## Work order · 14 December 2026

1. Recover the WordPress article and published artwork. Follow the local Sanofi case structure in English.
2. Build the six-material study and show the original design work, photographs and booklet.
3. Reconstruct the Zapoteca bottle in WebGL with rotation, refraction and a detachable oak base.
4. Check the built preview on desktop and mobile, including a fallback without WebGL. Leave the feature off for release and attach review evidence.

## Inbox

- The default branch lacks the ignored build/sites-vite-plugin.ts module required by vite.config.ts. Local builds used the existing module from the portfolio checkout.
- Before adding Grulani, npm test failed on the Monolog page's outdated text expectation in tests/rendered-html.test.mjs. This is outside the work order.

## Image sources

The photographs, fire and plant drawings, emblem, logotype, symbols, website, sketches and exploded view come from the Grulani WordPress article. Bottle studies come from the January 2018 Keynote and Nueva Zapoteca drawings. The seven labels are the February print artwork. The booklet uses selected March 2018 spreads, excluding prices and contact details. The six palette specimens and the oak surface are new illustrations generated with the built-in ImageGen tool for this draft. They do not document the original suppliers.

### materials.webp

Use case: photorealistic-natural. A single high-resolution photographic specimen plate, exactly 3:2 landscape, consisting of SIX isolated real material samples, precision arranged as a 3-column by 2-row invisible grid of equal squares on a seamless pure white background. This image will be sliced into six individual square images. True top-down view, no horizon, crisp sharp macro editorial photography, real textures, neutral diffused light, tiny soft contact shadows. Each object alone fills about 62 percent of the width and height of its own square, with generous completely white empty margins all around, equal visual weight, no touching. Center points at x 16.67%, 50%, 83.33% and y 25%, 75%. Top row left to right: 1) a loose circular heap of fine rich crimson cochineal red pigment powder, dark claret, a few stray grains, 2) a single irregular charcoal black chunk of burnt wood, distinctive delicate cracked grain, 3) a small loose mound of intense deep indigo blue dye powder with tiny uneven clumps. Bottom row left to right: 4) a single irregular chunky jade-green raw jade stone, slightly translucent along mineral edges, softly variegated natural green, 5) a single small folded swatch of off-white natural unbleached raw cotton fabric, coarse visible weave and lightly frayed edges, laid at a small angle, 6) a torn small sheet of lightly crumpled real metallic gold leaf foil with ragged edges, lustrous warm gold. Authentic tactile museum material studies, restrained. No containers, no bowls, no typography, no letters, no borders, no grid lines, no decoration, no other elements.

### oak.webp

Use case: product-mockup. One photorealistic square PBR diffuse albedo texture for a 3D object. Straight-on flat scan of a single continuous piece of fine-grained light honey natural white oak wood, very close detail, authentic small pores, fine growth rings running left to right with gentle curves, a few medullary rays, light warm pale beige and tan variations with some russet grain details. Scale is 14 cm across. Edge-to-edge even neutral scan of sanded untreated hardwood, no shading, no edges, no shadows, no boards, no seams, no knots, no cuts, no objects, no watermarks, no text, no perspective.

## Preview and evidence

[Recovered WordPress copy](wordpress.md) and [the new case](../../app/grulani/page.tsx) are separate. The five tabs, opening media, results, contributions, chapter summaries and footer follow the current local Sanofi template. The GitHub default branch predates that template, so the Grulani styles are scoped to this route. No homepage or production export list changed.

The model is a reconstruction. The early Adobe Dimension study supplies the body and stopper proportions. The later drawings and booklet show the detachable oak base. Refraction uses an approximation of the oval section, with a simulated studio, liquid surface and paper backing. The seven switchable labels adapt the original print sheets to the curved body. They are design studies, not exact scans of the production bottles.

The route requires NEXT_PUBLIC_GRULANI_PREVIEW=1 at build time. Keep that setting out of releases. From this portfolio-v1 directory, the local preview can be served again with the following command while the review export is present.

```sh
python3 -m http.server 4145 --bind 127.0.0.1 --directory outputs/grulani-preview
```

Open [Grulani](http://127.0.0.1:4145/grulani/) or [Sanofi](http://127.0.0.1:4145/sanofi/). The review export is local and ignored by Git. It uses an isolated copy of the current portfolio with only the Grulani route and assets added. On a clean checkout, install dependencies and use the following local development command to view Grulani independently.

```sh
NEXT_PUBLIC_GRULANI_PREVIEW=1 ./node_modules/.bin/next dev --webpack --hostname 127.0.0.1 --port 4146
```

For the browser guard use Playwright on the Node module path and a running built preview. CHROME can specify a local Chromium executable. GRULANI_PROOF can specify a screenshot directory.

```sh
PREVIEW_ORIGIN=http://127.0.0.1:4145 node tests/grulani.browser.cjs
```

### Checks on 14 December 2026

- The [browser guard](../../tests/grulani.browser.cjs) returned 404 before the route existed. The built route also returned 404 with the switch off.
- The combined local Next static export of the homepage, Sanofi and Grulani compiled and passed TypeScript. The Chromium guard passed at 1440 × 960 and 390 × 844. It covers the five chapters, seven labels, four booklet views, rotation, lift, zoom, reset, history and the WebGL fallback.
- Additional checks covered touch drag and lift with motion enabled at 375 × 812, and a WebKit lift at 430 × 932. These used browser emulation. No physical phone, actual bottle or production site was tested.
- ESLint passed on the Grulani source. The default branch build succeeded with the existing local build helper. The unrelated Monolog assertion failed before and after the change. Standalone repository-wide TypeScript also reports errors in app/page.tsx, db/index.ts and worker/index.ts.
- Awaiting independent review and visual approval. No merge or deployment.

[Introduction](proof/1440-intro.webp) · [Materials](proof/1440-materials.webp) · [Separated base](proof/1440-separated.webp) · [Mobile](proof/390-intro.webp) · [Touch rotation](proof/touch.webp) · [WebKit](proof/webkit.webp)
