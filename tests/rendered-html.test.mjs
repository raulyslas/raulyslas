import assert from "node:assert/strict";
import { access, readFile } from "node:fs/promises";
import test from "node:test";

async function render(pathname = "/") {
  const workerUrl = new URL("../dist/server/index.js", import.meta.url);
  workerUrl.searchParams.set("test", `${process.pid}-${Date.now()}`);
  const { default: worker } = await import(workerUrl.href);

  return worker.fetch(
    new Request(`http://localhost${pathname}`, {
      headers: { accept: "text/html" },
    }),
    {
      ASSETS: {
        fetch: async () => new Response("Not found", { status: 404 }),
      },
    },
    {
      waitUntil() {},
      passThroughOnException() {},
    },
  );
}

test("server-renders the portfolio homepage", async () => {
  const response = await render();
  assert.equal(response.status, 200);
  assert.match(response.headers.get("content-type") ?? "", /^text\/html\b/i);

  const html = await response.text();
  assert.match(
    html,
    /<title>Raúl Yslas — Product Design Lead for AI<\/title>/i,
  );
  assert.match(html, /Product design leader helping teams/);
  assert.match(
    html,
    /Product Design Lead<\/span><span>For Complex AI Systems<\/span><span>Strategy → Trusted Experience → Shipped Proof/,
  );
  assert.match(html, /RAUL/);
  assert.match(html, /YSLAS/);
  assert.match(html, /AI-ready product design is not a look\. It is a way of operating\./);
  assert.match(html, /Make the complex clear\. Make the idea real\./);
  assert.match(html, /Selected Projects/);
  assert.match(html, /Senior judgment\. Hands-on craft\./);
  assert.match(html, /Range &amp; Signals/);
  assert.match(html, /Computational thinking, senior design judgment, hands-on build\./);
  assert.match(html, /Built Across Disciplines/);
  assert.match(html, /Impactadora/);
  assert.match(html, /Flock/);
  assert.match(html, /Bring me the difficult middle\./);
  assert.match(html, /Sanofi/);
  assert.match(html, /Iterel/);
  assert.match(html, /Cogniself/);
  assert.match(
    html,
    /property="og:image" content="http:\/\/localhost(?::3000)?\/og\.png"/,
  );
  assert.match(html, /name="twitter:card" content="summary_large_image"/);
  assert.doesNotMatch(
    html,
    /codex-preview|react-loading-skeleton|Building your site|Portrait of Raul Yslas|Senior UX/i,
  );
});

test("server-renders the Monolog portfolio direction", async () => {
  const response = await render("/monolog");
  assert.equal(response.status, 200);

  const html = await response.text();
  assert.match(
    html,
    /<title>Raúl Yslas — Product Design Lead<\/title>/i,
  );
  assert.match(
    html,
    /aria-label="I turn complex problems into products that extend human capabilities\."/,
  );
  assert.match(
    html,
    /I’m a Product Design Lead, creative thinker, and hands-on builder/,
  );
  assert.match(html, /what AI genuinely enables/);
  assert.doesNotMatch(
    html,
    /AI is becoming the foundation of digital products/,
  );
  assert.match(html, /Spot what matters/);
  assert.match(html, /Lead through complexity/);
  assert.match(html, /Make the unfamiliar intuitive/);
  assert.match(html, /Augment the expert/);
  assert.match(html, /Deliver the outcome/);
  assert.match(html, /I look beneath the surface for the insight/);
  assert.match(html, /an opportunity not yet explored/);
  assert.match(html, /a clear path towards a product people can use/);
  assert.doesNotMatch(
    html,
    /becoming part of the foundation|decorate an interface with AI|Generation gets the attention|Augment the person\. Keep the judgment human\./,
  );
  assert.match(html, /Impactadora/);
  assert.match(html, /Flock Isobar/);
  assert.match(html, /20\+ countries/);
  assert.match(html, /Senior roles \+ selected freelance engagements/);
  assert.match(html, /AI is not a chatbot\. Stop designing it like one\./);
  assert.match(html, /A powerful idea deserves more than a prompt box\./);
  assert.match(html, /Find the context/);
  assert.match(html, /Break the pattern/);
  assert.match(html, /Bring me/);
  assert.match(html, /where judgment/);
  assert.match(html, /alt="Chevrolet logo"/);
  assert.match(html, /alt="Procter &amp; Gamble logo"/);
  assert.match(html, /alt="Sanofi logo"/);
  assert.match(
    html,
    /alt="Airbnb logo"[\s\S]*alt="American Express logo"[\s\S]*alt="Audi logo"[\s\S]*alt="Burger King logo"[\s\S]*alt="Chevrolet logo"[\s\S]*alt="Coca-Cola logo"[\s\S]*alt="Nike logo"[\s\S]*alt="Paramount logo"[\s\S]*alt="Procter &amp; Gamble logo"[\s\S]*alt="Sanofi logo"[\s\S]*alt="Sony logo"[\s\S]*alt="Starbucks logo"[\s\S]*alt="Uber logo"[\s\S]*alt="United Nations logo"[\s\S]*alt="WWF logo"/,
  );
  assert.doesNotMatch(html, /Website Strategy|Visual Identity/);
  assert.match(
    html,
    /property="og:image" content="http:\/\/localhost(?::3000)?\/og-monolog\.png"/,
  );
});

test("source is scoped to the finished portfolio", async () => {
  const [page, layout, css, packageJson] = await Promise.all([
    readFile(new URL("../app/page.tsx", import.meta.url), "utf8"),
    readFile(new URL("../app/layout.tsx", import.meta.url), "utf8"),
    readFile(new URL("../app/globals.css", import.meta.url), "utf8"),
    readFile(new URL("../package.json", import.meta.url), "utf8"),
  ]);

  assert.match(page, /const manifesto = \[/);
  assert.match(page, /const projects = \[/);
  assert.match(page, /const method = \[/);
  assert.match(page, /const proofRows = \[/);
  assert.match(page, /canvasRef/);
  assert.match(layout, /generateMetadata/);
  assert.match(layout, /\/og\.png/);
  assert.match(css, /--font-sans:/);
  assert.match(css, /--blue: #0000ff/);
  assert.match(css, /\.reel-frame/);
  assert.match(css, /\.printer-word/);
  assert.match(css, /\.proof-table/);
  assert.match(css, /\/assets\/noise\.gif/);
  assert.doesNotMatch(
    page,
    /SkeletonPreview|codex-preview|Starter Project|raul-portrait|Senior UX|LinkedIn references|finally reflect what/,
  );
  assert.doesNotMatch(
    layout,
    /codex-preview|Starter Project|_sites-preview|Senior UX/,
  );
  assert.doesNotMatch(css, /NeueBit|PPNeueBit|Rad|--acid|#dce42c/);
  assert.doesNotMatch(packageJson, /react-loading-skeleton/);

  await access(new URL("../public/og.png", import.meta.url));
  await access(
    new URL("../public/assets/brand-logos/chevrolet.png", import.meta.url),
  );
  await access(
    new URL(
      "../public/assets/brand-logos/procter-and-gamble.png",
      import.meta.url,
    ),
  );
  await access(
    new URL("../public/assets/brand-logos/sanofi.svg", import.meta.url),
  );
  await assert.rejects(
    access(new URL("../app/_sites-preview/SkeletonPreview.tsx", import.meta.url)),
  );
  await assert.rejects(
    access(new URL("../app/_sites-preview/preview.css", import.meta.url)),
  );
});
