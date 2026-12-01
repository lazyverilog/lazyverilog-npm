import assert from "node:assert/strict";
import { test } from "node:test";
import { assetDigest } from "../src/install.ts";

const NAME = "lazyverilog-lsp-v9.9.9-linux-x64-static";
const HEX = "a".repeat(64);
const page = `<clipboard-copy aria-label="Copy to clipboard digest for ${NAME}" value="sha256:${HEX}">`;

function stubFetch(api: number, apiBody: unknown, pageBody: string | null) {
  globalThis.fetch = (async (url: string | URL) => {
    if (String(url).includes("api.github.com")) return new Response(JSON.stringify(apiBody), { status: api });
    return pageBody === null ? new Response("", { status: 404 }) : new Response(pageBody);
  }) as typeof fetch;
}

test("reads the digest from the release API", async () => {
  stubFetch(200, { assets: [{ name: NAME, digest: `sha256:${HEX}` }] }, null);
  assert.equal(await assetDigest("v9.9.9", NAME), HEX);
});

test("falls back to the release page when the API is rate-limited", async () => {
  stubFetch(403, {}, page);
  assert.equal(await assetDigest("v9.9.9", NAME), HEX);
});

test("fails when neither source has a digest", async () => {
  stubFetch(403, {}, "<html></html>");
  await assert.rejects(assetDigest("v9.9.9", NAME), /HTTP 403/);
  stubFetch(200, { assets: [{ name: NAME, digest: null }] }, null);
  await assert.rejects(assetDigest("v9.9.9", NAME), /no SHA-256 digest/);
});
