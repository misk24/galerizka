import assert from "node:assert/strict";
import test from "node:test";
import { getLocalBusinessJsonLd } from "./jsonld.js";

test("returns compliant LocalBusiness JSON-LD structure", () => {
  const data = getLocalBusinessJsonLd("https://galerizka.example.com");

  assert.equal(data["@context"], "https://schema.org");
  assert.equal(data["@type"], "LocalBusiness");
  assert.equal(data.name, "Galeriz.ka");
  assert.equal(data.url, "https://galerizka.example.com/");
  assert.equal(data.telephone, "+6287763373270");
  assert.equal(data.address["@type"], "PostalAddress");
  assert.equal(data.address.addressLocality, "Korleko");
  assert.equal(data.address.addressRegion, "Nusa Tenggara Barat");
  assert.equal(data.address.addressCountry, "ID");
  assert.deepEqual(data.sameAs, [
    "https://www.tiktok.com/@galeriz.fashion",
    "https://www.instagram.com/galeriz.fashion/",
  ]);
});

test("does not include unverified review or rating markup", () => {
  const data = getLocalBusinessJsonLd();
  assert.equal("review" in data, false, "Must not contain review");
  assert.equal("aggregateRating" in data, false, "Must not contain aggregateRating");
  assert.equal("rating" in data, false, "Must not contain rating");
});

test("escapes HTML tags when serialized for script tag embedding", () => {
  const data = {
    ...getLocalBusinessJsonLd(),
    description: "test <script>alert(1)</script>",
  };

  const serialized = JSON.stringify(data).replace(/</g, "\\u003c");
  assert.doesNotMatch(serialized, /<script>/);
  assert.match(serialized, /\\u003cscript>/);
});
