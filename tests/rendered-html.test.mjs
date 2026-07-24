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
    /<title>Raúl Yslas — Product &amp; Creative Design Lead<\/title>/i,
  );
  assert.match(
    html,
    /I turn complex product and AI challenges into clear, trusted experiences teams can ship\./,
  );
  assert.match(html, /Impactadora/);
  assert.match(html, /Flock Isobar/);
  assert.match(html, /20\+ countries/);
  assert.match(html, /Selected freelance missions \+ senior product roles/);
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
  await assert.rejects(
    access(new URL("../app/_sites-preview/SkeletonPreview.tsx", import.meta.url)),
  );
  await assert.rejects(
    access(new URL("../app/_sites-preview/preview.css", import.meta.url)),
  );
});
