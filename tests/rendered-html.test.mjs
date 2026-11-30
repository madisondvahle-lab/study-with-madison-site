import assert from "node:assert/strict";
import { access } from "node:fs/promises";
import { register } from "node:module";
import test from "node:test";

// The production bundle targets workerd, where `cloudflare:workers` is a
// built-in module. Resolve it to a local stub so the worker can be imported
// and exercised under Node.
register(new URL("./support/cloudflare-loader.mjs", import.meta.url).href);

const templateRoot = new URL("../", import.meta.url);
const distRoot = new URL("../dist/", import.meta.url);

async function render(path) {
  const workerUrl = new URL("server/index.js", distRoot);
  workerUrl.searchParams.set("test", `${process.pid}-${Date.now()}-${path}`);
  const { default: worker } = await import(workerUrl.href);

  return worker.fetch(
    new Request(`http://localhost${path}`, {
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

test("server-renders the public home page", async () => {
  const response = await render("/");
  assert.equal(response.status, 200);
  assert.match(response.headers.get("content-type") ?? "", /^text\/html\b/i);

  const html = await response.text();
  assert.match(html, /<title>[^<]*Study With Madison[^<]*<\/title>/i);
  assert.match(html, /<nav class="nav home-nav"/);
  assert.doesNotMatch(html, /Your site is taking shape/);
  assert.doesNotMatch(html, /codex-preview/);
});

test("server-renders the terms of service with the beta pass terms", async () => {
  const response = await render("/terms-of-service");
  assert.equal(response.status, 200);

  const html = (await response.text()).replace(/&#x27;/g, "'");
  assert.match(html, /<h2>NCLEX Beta Pass<\/h2>/);
  assert.match(html, /one-time purchase of \$39\.00 \(USD\)/);
  assert.match(html, /no more than one activity in the portal/);
  assert.match(html, /Enrollment in the founding beta is limited to 75 passes\./);
  assert.match(html, /support@studywithmadison\.com/);
  assert.match(html, /manually end the buyer's Beta Pass access grant/);
  assert.match(html, /does not close the buyer's account/);
  assert.match(
    html,
    /Beta Pass purchases are refundable only under the conditions stated in the NCLEX Beta Pass section below\./,
  );
});

test("server-renders the beta page with checkout open", async () => {
  const response = await render("/beta");
  assert.equal(response.status, 200);

  const html = await response.text();
  assert.match(html, /Limited to <strong>75(?:<!-- -->)? seats<\/strong> for the founding beta\./);
  assert.match(
    html,
    /<a class="button beta-checkout-button" href="https:\/\/buy\.stripe\.com\/6oU4gAdkm2QB6d0czpao80s" rel="noopener">/,
  );
  assert.match(html, /Secure checkout through Stripe\./);
  assert.doesNotMatch(html, /Enrollment opening soon/);
  assert.doesNotMatch(html, /Checkout is not open yet/);
});

test("keeps the starter loading skeleton removed", async () => {
  await assert.rejects(access(new URL("app/_sites-preview", templateRoot)));
  await assert.rejects(access(new URL("public/_sites-preview", templateRoot)));
});
