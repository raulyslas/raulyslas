import assert from "node:assert/strict";
import { access, readFile } from "node:fs/promises";
import test from "node:test";

async function render() {
  const workerUrl = new URL("../dist/server/index.js", import.meta.url);
  workerUrl.searchParams.set("test", `${process.pid}-${Date.now()}`);
  const { default: worker } = await import(workerUrl.href);

  return worker.fetch(
    new Request("http://localhost/", {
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
    /<title>Raúl Yslas - Design Lead for AI-Ready Products<\/title>/i,
  );
  assert.match(html, /Design lead for AI-ready products/);
  assert.match(
    html,
    /I lead the design of products that need to be understood, trusted,\s*and built\./,
  );
  assert.match(html, /The problem is rarely taste\. It is translation\./);
  assert.match(html, /I close/);
  assert.match(html, /the gap/);
  assert.match(html, /Design leader, full-stack creative, product builder\./);
  assert.match(html, /Sanofi/);
  assert.match(html, /Iterel/);
  assert.match(html, /Cogniself/);
  assert.match(html, /Skood/);
  assert.match(html, /Elya/);
  assert.match(html, /ACNUR/);
  assert.match(html, /Grulani/);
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

test("source is scoped to the finished portfolio", async () => {
  const [page, layout, css, packageJson] = await Promise.all([
    readFile(new URL("../app/page.tsx", import.meta.url), "utf8"),
    readFile(new URL("../app/layout.tsx", import.meta.url), "utf8"),
    readFile(new URL("../app/globals.css", import.meta.url), "utf8"),
    readFile(new URL("../package.json", import.meta.url), "utf8"),
  ]);

  assert.match(page, /const activeWork = \[/);
  assert.match(page, /const services = \[/);
  assert.match(page, /const process = \[/);
  assert.match(page, /const archiveProjects = \[/);
  assert.match(layout, /generateMetadata/);
  assert.match(layout, /\/og\.png/);
  assert.match(css, /--font-sans:/);
  assert.match(css, /\/assets\/noise\.gif/);
  assert.doesNotMatch(
    page,
    /SkeletonPreview|codex-preview|Starter Project|raul-portrait|Senior UX/,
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
