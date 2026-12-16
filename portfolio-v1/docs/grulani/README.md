# Grulani · revised draft for review

## Grulani · single bottle courtyard · 16 December 2026

[Local preview](http://127.0.0.1:4145/grulani/mezcal/?revision=tinte-1#inicio) · [Desktop](tinte/1440-portada.webp) · [Phone layout](tinte/390-portada.webp) · [Before and after](tinte/1440-comparacion.webp) · [Scroll](tinte/scroll.mp4) · [Liquid and foil detail](tinte/detalle.mp4) · [Materials and rebuild](tinte/README.md)

1. Apply the Grulani glass and wood work to all seven single-bottle covers. Use textured stone, grana paper and the existing label artwork.
2. Keep the sunlight and cast shadows fixed. Animate the gold leaf and ink with scroll position and drive the meniscus with scroll acceleration. Respect reduced motion.
3. Bring the agreed headline and Galano into the opening. Check the title against the disc on phone, tablet and desktop.

The [cover regression](../../tests/grulani-tinte.browser.cjs) failed with an amber cast and later reproduced a collision at 1050 px. Both passed on the final gated build in Chrome and WebKit. In Chrome the red minus blue sample in the clear glass changed from 126.9 to 15.57. The [inertia](../../tests/grulani-inertia.browser.cjs) and [site](../../tests/grulani-mezcal.browser.cjs) checks passed in Chrome, including switching varieties, the separate interactive viewer, ES/EN and automated accessibility. The static export, TypeScript, scoped lint, material checksums and small CPU render checks passed.

The embedded browser failed twice while locating and opening the tab. That handoff is parked. The preview address was tested separately. The separate viewer and the other website versions were left unchanged. This is a local review build with no production release. Physical device testing and independent visual approval remain pending.

## Grulani V3 · product materials and light · 15 December 2026

[Local preview](http://127.0.0.1:4145/grulani/mezcal/v3/?revision=oficio-1#inicio) · [Detail comparison](oficio/detalle.webp) · [Portrait comparison](oficio/portada-comparacion.webp) · [Seven bottles comparison](oficio/siete-comparacion.webp) · [Browser light sweep](oficio/luz.mp4)

1. Rework the bottle materials in the V3 opening and seven-bottle lineup. Preserve the Grulani artwork, wood feet and stone settings. Use separate variations in the glass and wood.
2. Light the uncoloured spirit through the glass and soften the background focus. Keep the camera and bottles still while the gilding, glass and shadows respond together.
3. Refresh the complete image set together, check the page in both languages and supply stills and a recording for review.

The [cover regression](../../tests/grulani-portada.browser.cjs) failed before the change. Mean red minus blue in the unprinted glass patch fell from 54 to 8, while the adjacent gold patch measured 135 after export. The comparison images place the earlier revision on the left. The detail uses matched crops of the two web assets. The portrait uses Chrome at 1161 × 1262 CSS pixels at 2×. The 96-frame recording used the real pointer interaction with all nine updated exposures.

[Portrait](oficio/portada.webp) · [Desktop](oficio/escritorio.webp) · [Phone layout](oficio/movil.webp) · [Collection](oficio/siete.webp) · [Scene sources and rebuild](oficio/README.md)

The gated export, TypeScript, scoped lint, cover, courtyard, collection, viewer, navigation, reduced motion and automated accessibility checks passed in Chrome and WebKit. Both scene recipes were also run from the packed files at preview size on CPU. The embedded browser connection failed while opening a fresh tab and while looking up the existing tab. That step is parked. The local URL was verified separately. No physical phone test or independent visual acceptance yet. No production release. The other versions and the separate interactive viewer are unchanged.

## Grulani V3 · cover correction · 15 December 2026

[Fresh local preview](http://127.0.0.1:4145/grulani/mezcal/v3/?revision=cantera-1#inicio) · [Reproduction and fix](portada/comparacion.webp) · [Portrait at 2×](portada/portada.webp) · [Desktop](portada/escritorio.webp) · [Phone](portada/movil.webp) · [Light movement](portada/luz.mp4)

1. Prevent the original green cover and cropped lighting sequence from appearing under the grana header. Use a single revision key for the poster and all light positions at both sizes.
2. Restore the Muse headline in Spanish and English using the existing Galano files. Separate the location and category from the heading. Remove the unsupported translation from the opening family paragraph and restore the first sentence from Muse.
3. Reproduce the reported portrait layout at 1161 × 1262 CSS pixels at 2×. Verify the transition into the gold disc, automatic and manual lighting, and the wide and phone layouts.

The [cover check](../../tests/grulani-portada.browser.cjs) failed before the change with the old poster and light URLs. The comparison reproduces the original green images from e268cfc at their former URLs. To repeat that scenario, set GRULANI_PREVIOUS to a directory containing patio.webp and luz-0.webp through luz-8.webp from that revision's public/assets/grulani/solar folder. Without that directory the check still detects requests to unversioned paths. This reproduces the symptom without inspecting the visitor's cache.

The gated export, TypeScript, scoped lint and browser checks for the cover, courtyard, lineup, navigation, product viewer and automated accessibility passed in Chrome and WebKit. The recorded sweep requested nine distinct revised exposures and zero older ones. A connection error prevented both refreshing the existing in-app tab and opening a fresh one. Independent visual review, physical phone checks and production release remain pending. The revision is limited to the V3 opening. V4 is unchanged.

## Grulani V3 · Siete magueyes · 15 December 2026

[Local preview](http://127.0.0.1:4145/grulani/mezcal/v3/#mezcales) · [Original beige scene and current browser capture](cantera/siete-comparacion.webp) · [Full size](../../public/assets/grulani/solar/siete.webp) · [Packed scene](cantera/siete.blend)

1. Extend the cover stone from the wall and fret to the landing below the seven bottles. Preserve the camera, glass, product order and wooden feet.
2. Check the rendered collection in desktop and mobile layouts and retain the evidence for review.

The [browser check](../../tests/grulani-cantera.browser.cjs) caught the smooth landing before the change. At 1440 CSS pixels the standard deviation of brightness on the front course rose from 5 to 30. The wall and step checks passed in Chrome at 1440 and 390 CSS pixels and WebKit at 390. The edited scene reopened with all textures packed. No physical device test. The still remains in the gated V3 preview pending independent review.

## Grulani V3 · grana and weathered stone · 15 December 2026

[Local preview](http://127.0.0.1:4145/grulani/mezcal/v3/) · [Before and after](cantera/comparacion.webp) · [Light in motion](cantera/luz.mp4) · [Relief under opposite lights](cantera/greca.webp) · [Desktop](cantera/escritorio.webp) · [Mobile](cantera/movil.webp)

1. Change the V3 green surfaces and type to grana. Keep the product colors, wood bases and V3 composition.
2. Model the foreground in natural stone and the rear steps in grana. Use the supplied staircase for mineral variation, weathering and joints. Rebuild the central fret and its frame from individual stones. Apply the same material to the seven-bottle setting.
3. Soften the cast shadows and move them with the light over the gold. Keep the existing pointer, scroll, keyboard and reduced motion behavior.
4. Check the preview and retain a comparison for independent review. V4 is unchanged.

The [courtyard](cantera/altar.blend) and [lineup](cantera/siete.blend) reopen in Blender with all textures packed. Only the stone area of the reference is included. Each block uses a sample of the risers with displaced edges, pits, mineral deposits and varied surface normals. The relief consists of short lengths at varying depths, including a separately jointed border. The collection is a single still.

The courtyard uses nine Cycles renders from one camera. Frame 2 doubles as the poster. A broad sun and a reflection source move across the scene together. The browser blends complete exposures, including the back wall, glass, relief and returns. There is a smaller set for narrow screens. The two nearest exposures load at rest with normal motion. With reduced motion the poster stays still until manual adjustment.

The [browser check](../../tests/grulani-cantera.browser.cjs) failed on the previous V3. Both side stairs and the front fret showed zero brightness change between opposite positions. On the new 1440 px capture, the absolute mean changes were 5.57 and 6.37 on the stairs and 13.23 on the fret on a 0 to 255 scale. The signed differences on the wall beside the gold went in opposite directions, +23.17 and −20.46. The checks compare samples outside the gold itself.

The preview export, TypeScript, scoped lint, new check and [V3 interaction and accessibility check](../../tests/grulani-solar.browser.cjs) passed in the applicable environments. Browser runs used Chrome at 1440 and 390 CSS pixels and WebKit at 390. The recording uses a scripted pointer sweep. Physical devices, screen reader review and independent visual approval are pending. The separate Monolog issue remains parked. V3 still requires NEXT_PUBLIC_GRULANI_PREVIEW=1. No production release.

## Grulani · Leyenda Contemporánea. · 15 December 2026

[Local V4](http://127.0.0.1:4145/grulani/mezcal/v4/) · [Before and after](muse/pruebas/comparacion.webp) · [Scroll recording](muse/pruebas/papel.mp4) · [Desktop](muse/pruebas/1440-full.webp) · [Mobile](muse/pruebas/390-full.webp)

1. Recover the exact Muse text, including spelling and punctuation. Make “Leyenda Contemporánea.” the main claim. Move “Una nueva tradición.” to the family section.
2. Use Galano Grotesque, the original lettering and the original high resolution TIFFs. Cut the steps into the photo and color blocks. Restore the rhythm of red and black, indigo, turquoise, paper, charcoal and red. Use the actual foil texture for the light response.
3. Present the seven bottles together without the stone scene. Retain the interactive bottle, including the camera position as the label changes. Use the original tasting and botanical notes.
4. Verify both languages against the archive on the built site. Check keyboard navigation, motion preferences and the phone layout, then attach evidence for review.

The [Spanish transcript](muse/es.txt) comes from grulani---bienvenido---es.html. Its language link selects [the English version](muse/en.txt) in grulani---welcome---en.html. The two pages in GRULANI FINAL/Website link directly to each other. [The larger archive](muse/archivo.txt) contains the text of the first Muse layout of each of the 58 HTML files, including the separate phone directory. Four shell pages have empty bodies. The text was extracted from the documents in source order without executing their scripts. This order sometimes differs from the intended reading order. White space between blocks is normalized. Artwork, text embedded in photographs and code are excluded. The transcript retains historical prices, form responses and age prompts.

The [preview](../../app/grulani/mezcal/v4) uses the desktop copy across breakpoints. The redesign changes the reading order. It retains all 68 Spanish and 54 English public home blocks, with additional interactive controls and selections from the product, community, history and process pages. The original form status messages and the English age widget remain in the transcript. The contact form prepares a mail draft. The archive had no usable blog or policy pages. Blog opens the original history excerpt and legal links prepare email requests. No messages or orders were sent. Check historic claims and contacts before publication.

The photograph P1050933.tif is the high resolution source of the original Muse jimador image. Seven more photographs from Fotos Grulani appear on the page and in the reading panels. The signature is from Logo+posicionamiento.png. The moving foil uses an approximation of surface slope and roughness derived from Materials/Oro.jpg. The group is a new Cycles render on a light studio background. The independent WebGL viewer is shared with the existing portfolio.

The preview route returned 404 before implementation. The [browser guard](../../tests/grulani-imprenta.browser.cjs) compares the original blocks with the rendered page, allowing white space changes for wrapping. It also checks that all editorial strings in muse.json occur in the transcribed archive. The gated export, TypeScript, scoped lint, Chrome at 1440 and 390 CSS pixels and WebKit at 390 passed. An automated accessibility check caught a duplicated landmark name, corrected before the final run. Physical phones, a screen reader and independent visual approval remain outstanding. The unrelated Monolog check remains parked. V4 stays behind NEXT_PUBLIC_GRULANI_PREVIEW=1.

## Grulani · the stone courtyard · 15 December 2026

[Local V3](http://127.0.0.1:4145/grulani/mezcal/v3/) · [V2 and V3 side by side](solar/comparison.webp) · [Light study in the browser](solar/light.mp4) · [Desktop](solar/desktop.webp) · [Mobile](solar/mobile.webp) · [Full page](solar/site.webp) · [Interactive bottle](solar/viewer.webp)

1. Reinterpret the Muse story for Grulani, retaining the maker, reserve, bottle, process and community. Pair Galano and the original marks with Instrument Serif, dark jade, limestone and a vermilion accent.
2. Model the terrace and its relief. The construction of [Mitla's frets](https://lugares.inah.gob.mx/es/node/5594) informed the way the hooked stones fit between two smooth bands. [Pedro Reyes's sculpture](https://www.lissongallery.com/exhibitions/pedro-reyes) informed the scale and the balance of mass and space. This is a new composition.
3. Render the bottles facing forward in one light field, with glass, mezcal and neighboring bottles in the ray paths. Keep the seven controls in the physical order of the lineup. Keep the same live bottle, rotation and lift when changing ink.
4. Light the rough metal with a moving source. Provide scroll, pointer and keyboard control. Honor reduced motion and review both languages.
5. Check the preview export, capture the result and keep V1 and V2 available. Leave the new route behind NEXT_PUBLIC_GRULANI_PREVIEW=1 pending independent review and visual approval.

[Courtyard scene](solar/altar.blend) and [seven-bottle scene](solar/siete.blend) contain packed textures. Both were reopened in Blender and checked for missing files. In the first scene, frame 2 is the poster. Frames 1 through 9 move the area light over the same metallic surface. The page blends adjacent render crops over the fixed camera frame. The reflection and the light seen through the glass were traced in Cycles. The browser does not trace the entire group in real time. Under reduced motion the visitor can still adjust the light with the slider. The individual 3D viewer uses the existing real-time bottle and liquid model.

The new URL returned 404 before implementation. The gated static export, TypeScript, scoped lint, Grulani portfolio check and V1 and V2 browser checks passed. The [V3 browser check](../../tests/grulani-solar.browser.cjs) ran against the export at 1440 and 390 CSS pixels in Chrome and at 390 in WebKit. It covers the framing, light, language, navigation, all seven labels while raised, back view, materials, process, catalogue dialog and automated accessibility checks. Chrome also compared stopper pixels across varieties. Run with Node and Playwright, Sharp and axe-core available. Set PREVIEW_ORIGIN if the server is on another port and GRULANI_BROWSER=webkit for WebKit.

The images and contacts follow the supplied archive. Verify historical claims and contact details before publishing. The catalogue prepares an email draft. The tests did not send any requests. Physical devices, screen reader review and independent visual approval remain outstanding. The separate Monolog issue remains in the inbox. No production release.

## Grulani · the stepped design · 15 December 2026

[Version 2](http://127.0.0.1:4145/grulani/mezcal/v2/) · [Archive and V2](fuego/compare.webp) · [Desktop](fuego/desktop.webp) · [Mobile](fuego/mobile.webp) · [Turn, change labels and lift](fuego/turn.mp4) · [Portfolio viewer](http://127.0.0.1:4145/grulani/?agave=jabali#bottle)

1. Recover the Spanish and English welcome pages, Galano Grotesque, gold artwork, harvest image and stepped sequence from the family’s archive.
2. Restore the family portrait, catalogue, three bottle materials, grounding of the base, roots, values and contact invitation.
3. Bring the warmer red to both interpretations and the case, including the print sheets, Jabalí, films and studio label. Keep Lumbre fuchsia.
4. Let the gold catch the light on scroll and respect reduced motion.
5. Match the rotating Zapoteca to the light and materials of the product renders. Hold the camera, rotation and lift through a change of variety.
6. Compare the rendered result to the archive and check desktop, mobile, keyboard, touch and motion behaviour.

The layout follows the two Muse welcome pages in GRULANI FINAL/Website. The archive's Galano webfonts, gold marks, signature, material samples and photograph of the jimador are local. Spelling and punctuation have been edited. The text on turquoise is dark for contrast. The product and community links open within the page. The shop icon leads to the catalogue, and the original blog entry opens the mezcal story. The catalogue form prepares an email draft. The legal links request the documents by email because the archive did not include policies. No orders, messages or form submissions were sent. The historical contact details and claims are reproduced from the archive and need verification before publication.

The shared viewer projects ray-traced light from 48 Cycles angles onto the moving glass mesh. Adjacent samples blend in bottle coordinates. The live shader still calculates the moving meniscus, steep angles and the exposed base. Rotation, the carved cap, lift, liquid and label remain interactive. The glass uses studio lighting against the light background of the original site. This is a real-time approximation. V1 keeps its layout and shares the warmer ink and aligned product shots. The camera is now identical across the seven cover variants, so one two-light surface map serves all of them.

The new URL initially returned 404 and the earlier header failed the new ink check. The gated export, TypeScript, scoped lint and browser checks passed. Chromium tested 1440 and 390 px, including all seven labels while turned and lifted, matching stopper pixels, gold reflection, reduced motion and automated accessibility. WebKit tested the menu, language, selection, rotation and lift at 430 px. The earlier case checks for glass, liquid, cuts, colour and V1 navigation passed. The older unrelated Monolog item remains parked. Physical phones, screen reader review, independent visual approval and production release are pending.

## Liquid in motion · 15 December 2026

[Compare the cover and the catalogue in motion](patio/inertia.mp4) · [Local cover](http://127.0.0.1:4145/grulani/mezcal/) · [Local 3D catalogue](http://127.0.0.1:4145/grulani/mezcal/#mezcales)

1. Use changes in vertical scroll speed to disturb the mezcal. Allow a brief rebound and let the surface settle at constant speed or at rest.
2. Keep the ripple inside the shoulder of each of the seven bottles under both cover lights. Carry the motion into the shared interactive bottle, including the case study.
3. Check the effect against the exported site on desktop and mobile layouts, including reduced motion.

The video pairs two browser captures of the same scroll down and back up. The left view uses 17 Blender Cycles renders per light of the air and mezcal boundary in the original bottle. Each state adjusts the mean height to preserve the mesh volume as the rim follows the wall. Only the selected bottle needs a surface image, around 220 KB. The right view calculates the changing surface normal, reflections and refraction in WebGL.

Both views approximate a small, damped wave in an asymmetric bottle. Vertical acceleration changes apparent gravity. The response at the curved shoulder is tuned for legibility and has not been measured on a physical bottle. The page measures actual scroll movement so a wheel at the end of the page cannot keep shaking the glass. Reduced motion keeps the surface still.

Before the change the cover showed zero movement after braking. In Chromium at 1440 × 960 and 390 × 844, the shoulder changed after release and the label stayed fixed. The surface settled and reduced motion produced no changes. WebKit at 430 × 932 tested each cover variety and the live bottle. The preview build, TypeScript, scoped lint, brand navigation, automated accessibility, bottle detail and drag checks passed. Physical phone testing, independent visual approval and release remain pending.

## Boca de fuego · brand site interpretation · 15 December 2026

[Local prototype](http://127.0.0.1:4145/grulani/mezcal/) · [Archive and proposal](patio/comparison.webp) · [Desktop](patio/site.webp) · [Mobile](patio/sitio-movil.webp) · [WebKit](patio/mobile.webp) · [3D study](patio/lift.webp) · [Editable hero scene](patio/Patio-Jabali.blend)

1. Retain the archived launch website and give the contemporary interpretation its own gated route.
2. Build the opening and closing scenes around the stepped platforms, cochineal walls and gold discs of the archive.
3. Render seven bottles with two lighting setups each and four close studies of the glass, paper, carved stopper and oak base.
4. Tie each selection to its tasting notes and the interactive bottle. Offer rotation, reverse, lift and reset without requiring a drag.
5. Retell the family and palenque story in Spanish and English using the original website.
6. Verify keyboard and touch navigation, reduced motion, fallback images, screen sizes and automated accessibility.

The source is the family's archived Muse site in GRULANI FINAL/Website. Its Spanish home page, individual product descriptions and process pages informed the copy. The monochrome photographs and botanical watercolours come from its images directory. The Lumbre page reused another variety's illustration, so the new page uses the general agave engraving there. The email link comes from the archive and has not been tested for delivery. Prices, shopping and the original form are outside this editorial preview.

The hero combines two physically rendered lighting states as the pointer and page move. The catalogue uses the live WebGL viewer and approximates refraction and liquid movement. The main render was assembled in Blender Cycles from the case geometry, print textures, wood and paper. The packed Jabalí scene has the cover camera and four detail cameras. It defaults to CPU rendering for portability and was reopened and rendered at reduced resolution. The gold disc, stucco court and stone plinth are art direction for this interpretation. Instrument Serif is bundled under the OFL. The site assets are local.

The new URL initially returned 404. The exported prototype passed the build, TypeScript, scoped lint and browser checks at 1440 × 940 and 390 × 844. Axe reported no violations under the selected WCAG A/AA and best practice rules at those sizes. A 320 px check covers the heading, lighting, partial scroll, disabled WebGL and entry from the portfolio. WebKit at 430 × 932 tested the touch menu, Coyote, lift, reverse, reset and stopper. Existing case navigation, motion and colour checks passed. The earlier Monolog failure remains parked. Automated checks do not establish full accessibility. A physical phone, screen reader review, independent visual approval and release are pending.

## Grana · 15 December 2026

1. Use a deeper cochineal red for the Grulani page, diagrams, marks and swatch.
2. Carry the same ink through Jabalí, the red details on all seven labels, the launch site, product photograph and both identity films.
3. Check rendered ink in the browser, including the 3D label, the gold and the distinct fuchsia of Lumbre.

[Before and after](proof/grana.webp) · [Materials](proof/grana-materials.webp) · [Interactive Jabalí](http://127.0.0.1:4145/grulani/?agave=jabali&revision=grana#bottle) · [Turn the bottle](proof/jabali-motion.mp4)

The proposed display colour is **#A6193E**. Original photographs, print sheets and film files are preserved. Each source uses its own sampled red to map the ink to grana at display time. The 3D viewer applies the ink before fibre texture and studio shading. The colour of the paper, wood, glass and copper therefore still varies with the light. The screen treatment is a portfolio interpretation, not a physical print proof.

The previous export showed scarlet in the sheet, bottle and photograph. The new browser check passed at 1440 × 960 and 390 × 844 in Chromium. A separate WebKit check at 430 × 932 covered the cover, cochineal, films, motif, Jabalí and Lumbre sheets, WebGL, photograph, launch website and touch controls. The isolated export, TypeScript, scoped lint and four existing Grulani browser checks passed. The unrelated Monolog check remains parked. Physical phones, visual approval and independent review remain pending. The route stays gated.

## Liquid and the Jabalí reference · 15 December 2026

1. Show the mezcal responding to rotation and lift, then coming to rest.
2. Follow the uneven inner wall, green heel and shoulder reflections in the Jabalí photograph.
3. Fit the original pedestal and match the wood on the foot and stopper.
4. Move the arched band towards the front and reproduce the photographed Jabalí label, preserving the original reverse.

[Open Jabalí](http://127.0.0.1:4145/grulani/?agave=jabali#bottle) · [Watch the drag and release](proof/jabali-motion.mp4) · [Bottle](proof/jabali.webp) · [Reverse](proof/jabali-back.webp) · [Lift](proof/jabali-lift.webp) · [Stopper](proof/jabali-stopper.webp)

The camera and material references are the supplied photograph and the original Grulani upload jabali-700ml-premium-2.jpeg. The mesh in pedestal.json is a triangulated export of Grulani_base_final.obj from the Grulani_botella_final Rhino archive dated 29 March 2018. It retains the original normals, with the height and oval adjusted to the seat of this glass study. The timber uses the oak texture from the Dimension archive with separate grain directions on the plinth and the closure.

The label uses the January 2019 Grulani proof for the reverse, original motifs and signatures. The photographed version places the coloured spine further forward. Its positioning and the lower cut are estimated from the photograph. The Jabalí front and short white inscription are reconstructed from the photograph. The other six varieties retain their respective artwork and use the revised layout for the side fields. Dashes stand in for the lot, bottle number and harvest values that cannot be read with certainty.

Three damped wave modes move the refracting surface. The simulation responds to turning speed, stopping, changes of elevation and lifting. Glass thickness, irregularities and fluid response are visual approximations. The viewer stops rendering when the waves settle and suppresses slosh for reduced motion.

The new browser check failed on the previous build with no movement after release. The revised build passed at desktop and mobile widths, including rest, a stationary base, the red band and reduced motion. The attached recording samples the exported viewer at 25 frames per second using scripted pointer input. It illustrates the response and does not measure device performance. WebKit touch checks used a 430 × 932 emulated screen. Visual approval, independent review and testing on physical phones are pending. The route remains gated.

## Previous bottle details · 15 December 2026

1. Recess the original agave emblem into the wood. Preserve the printed paper seal.
2. Follow the round foil corners and the arched band around the oval bottle.
3. Recover the seven backs from the 2019 sheets and check them at reading distance.

[Open the local viewer](http://127.0.0.1:4145/grulani/#bottle). Select **Back label** and change the agave to compare the original lettering. Select **View stopper** and drag to turn the cut into the light. The plus button magnifies either detail. **View bottle** returns to the full view.

The source is the seven-page Illustrator export *Etiquetas 2019 - Todas* (00154637.pdf, 18 January 2019). Each wrap texture uses one complete plate, without the red guide. The earlier label studies remain in Materials & labels. The 151 × 90 mm spacing of the corner centres, 5 mm foil circles and off-centre arch follow the print path. The paper margin of about 1.45 mm around the foil and the recess depth of about 0.6 mm are estimates from the Tobalá, Coyote and stopper photographs. The wood continues through the cut. The paper strip still carries the inked emblem in the neck photograph.

[Front](proof/1440-front.webp) · [Edge](proof/1440-die-cut.webp) · [Fold](proof/1440-arch.webp) · [Stopper](proof/1440-stopper.webp) · [WebKit stopper](proof/webkit-stopper.webp) · [WebKit back](proof/webkit-back.webp)

[Espadín](proof/1440-reverse-1.webp) · [Coyote](proof/1440-reverse-2.webp) · [Jabalí](proof/1440-reverse-3.webp) · [Tepeztate](proof/1440-reverse-4.webp) · [Lumbre](proof/1440-reverse-5.webp) · [Tobalá](proof/1440-reverse-6.webp) · [Tobasiche](proof/1440-reverse-7.webp)

The new browser check failed on the previous export because the crown had no cut walls and the sheet had no projecting corners or arch. It also caught light leaking through the blue arch where the paper crossed the glass. The final export passed the geometry check, the arch pixel check, the seven back views and the existing motion and interaction checks at 1440 × 960 and 390 × 844. The isolated build, TypeScript and scoped lint passed. Touch checks used emulated Chromium at 375 × 812 and WebKit at 430 × 932. The project-wide Monolog failure remains parked. Physical measurements, independent review and visual approval are pending. The route remains gated.

## Revision for review · 14 December 2026

1. Match the Sanofi navigation and use the portfolio's motion language with Grulani artwork.
2. Recover the WordPress parallax, glyph construction and animated label compositions.
3. Restore the original palette and material photographs, remove the booklet.
4. Clean up the pencil studies and give the seven prototype profiles a rotating technical view.
5. Refine the interactive bottle, including the oak, glass, seal and printed paper.
6. Verify in the built preview on desktop and phone layouts. Keep the route gated for review.

## Original work order · 14 December 2026

1. Recover the WordPress article and published artwork. Follow the local Sanofi case structure in English.
2. Build the six-material study and show the original design work, photographs and booklet.
3. Reconstruct the Zapoteca bottle in WebGL with rotation, refraction and a detachable oak base.
4. Check the built preview on desktop and mobile, including a fallback without WebGL. Leave the feature off for release and attach review evidence.

## Inbox

- The default branch lacks the ignored build/sites-vite-plugin.ts module required by vite.config.ts. Local builds used the existing module from the portfolio checkout.
- Before adding Grulani, npm test failed on the Monolog page's outdated text expectation in tests/rendered-html.test.mjs. This is outside the work order.

## Current draft

[Grulani](http://127.0.0.1:4145/grulani/) and [Sanofi](http://127.0.0.1:4145/sanofi/) are available in the local review export. The homepage, Sanofi source and production route list are unchanged. Grulani remains behind NEXT_PUBLIC_GRULANI_PREVIEW=1. The portfolio checkout with the Sanofi template is newer than the GitHub default branch, so the editorial tab component and its scroll behavior are adapted locally in this route.

### Sources and interpretation

- The [recovered WordPress article](wordpress.md) is the original text. The [case page](../../app/grulani/page.tsx) condenses it in English. The saved Elementor settings supply the motion references for the mask, agave, fire, palette and alphabet. Distances and timing are adapted to the tabbed layout.
- The six material photographs and source colors come from the original WordPress uploads. The Grana revision above changes how red is displayed. The material buttons toggle between a photograph and its corresponding swatch. The original Emblem film, Etisgif label motion and clay sequence are encoded as silent MP4 files. The emblem uses the opening segment of Grulani-Logo.mp4.
- The two source glyphs use the original Fire-2 and Plant SVG paths, with space around the stroke ends. The seven animated motif studies are vector interpretations of the February print artwork. The original unfolded print sheets are shown separately.
- The pencil sheet is an AI-assisted redraw using the supplied screenshot. It retains the group of vessel studies, with differences in individual lines. The four-view drawing comes from Nueva Zapoteca. The seven turning profiles use estimated proportions from the January 2018 presentation. They are illustrative comparisons, not manufacturing drawings.
- The interactive model uses the early Dimension proportions, the later detachable seat and the original labels. The wood shader maps the draft oak texture over the foot, rim and stopper, including the relief of the brand. The agave paper texture comes from Materials/Papel.jpg. Glass uses the refraction of rays through nested ellipses, an approximate liquid surface and simulated studio lighting.
- The booklet, earlier photocopy, montage of seven renders and generated palette are absent from this edition.

### Checks and evidence

The motion guard caught the missing moving tab indicator on the previous built draft. The review export passed the build and TypeScript. Both browser guards passed against the built site. Sanofi and Grulani matched at 1440 × 960 and 390 × 844. The bars were 54 pixels high and ended 134 and 126 pixels from the top respectively. Checks cover scroll hide and reveal, tab positioning, keyboard and history, parallax, material swatches, seven motif combinations, the rotating study, all seven print labels, rotation, lift, reset, zoom, reduced motion and WebGL fallback.

[Opening](proof/1440-intro.webp) · [Research](proof/1440-sources.webp) · [Identity](proof/1440-glyphs.webp) · [Materials](proof/1440-materials.webp) · [Composition](proof/1440-assembled.webp) · [Pencil](proof/1440-pencil.webp) · [Technical sheet](proof/1440-profiles.webp) · [Mid-turn](proof/1440-turn.webp) · [Fourth shape](proof/1440-study4.webp) · [Lift](proof/1440-separated.webp) · [Mobile](proof/390-intro.webp) · [Paper and foil](proof/1440-finish.webp) · [Touch](proof/touch.webp) · [WebKit](proof/webkit.webp)

The Grulani lint check passed. The repository build succeeded with the existing local build helper. With the preview gate off, the route returned 404. The wider npm test still fails on the same Monolog copy expectation as the original baseline. The touch check at 375 × 812 and WebKit lift at 430 × 932 used emulation. No physical phone, actual bottle or production site was tested. Independent review and visual approval are pending.

The review export is local and ignored by Git. It uses an isolated copy of the current portfolio with only the Grulani route and assets added. From this portfolio-v1 directory, serve an existing export with the following command.

```sh
python3 -m http.server 4145 --bind 127.0.0.1 --directory outputs/grulani-preview
```

For a clean checkout, install dependencies and use this command to view Grulani independently.

```sh
NEXT_PUBLIC_GRULANI_PREVIEW=1 ./node_modules/.bin/next dev --webpack --hostname 127.0.0.1 --port 4146
```

For the guards use Playwright, axe-core and Sharp on the Node module path. CHROME can specify a local Chromium executable. GRULANI_PROOF can specify a screenshot directory. The motion comparison requires the export with Sanofi included.

```sh
PREVIEW_ORIGIN=http://127.0.0.1:4145 node tests/grulani.browser.cjs
PREVIEW_ORIGIN=http://127.0.0.1:4145 node tests/grulani-motion.browser.cjs
PREVIEW_ORIGIN=http://127.0.0.1:4145 node tests/grulani-details.browser.cjs
PREVIEW_ORIGIN=http://127.0.0.1:4145 node tests/grulani-liquid.browser.cjs
PREVIEW_ORIGIN=http://127.0.0.1:4145 node tests/grulani-grana.browser.cjs
PREVIEW_ORIGIN=http://127.0.0.1:4145 node tests/grulani-mezcal.browser.cjs
PREVIEW_ORIGIN=http://127.0.0.1:4145 node tests/grulani-inertia.browser.cjs
PREVIEW_ORIGIN=http://127.0.0.1:4145 node tests/grulani-fuego.browser.cjs
```

## Generated artwork prompts

### pencil.webp

Edit the provided screenshot of the designer's ORIGINAL pencil sketches of mezcal vessels. Restore this drawing as a high resolution pure white page for a design archive. Preserve faithfully the exact individual bottle concepts, their proportions, relative positions, the varied cap shapes, elliptical construction lines, center lines, lightly sketched overlapping geometric arcs and the small circled annotations. Fine crisp graphite pencil marks, natural hatching and spontaneous subtle exploratory strokes, a lighter tighter industrial designer's hand. Keep ALL the original bottles, including the side views, fully visible. Clean up the dark areas particularly on the lower left two bottles by retracing their actual thin pencil outlines and removing all the photocopier artifacts, large black solid areas, dirt, gray blocks, background gradients, collage seams, cast shadows and smears. No bold black fills, no marker. No typed text, no fragment of text from the left of the screenshot, no new annotations or decoration. Square-ish portrait page, center the group with white margin all around. Solid flat pure white #ffffff background right to all four edges, no paper edge or border.

### oak.webp

Use case: product-mockup. One photorealistic square PBR diffuse albedo texture for a 3D object. Straight-on flat scan of a single continuous piece of fine-grained light honey natural white oak wood, very close detail, authentic small pores, fine growth rings running left to right with gentle curves, a few medullary rays, light warm pale beige and tan variations with some russet grain details. Scale is 14 cm across. Edge-to-edge even neutral scan of sanded untreated hardwood, no shading, no edges, no shadows, no boards, no seams, no knots, no cuts, no objects, no watermarks, no text, no perspective.
