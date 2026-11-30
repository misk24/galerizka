import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import test from "node:test";

test("Hero image contains descriptive Indonesian alt text", () => {
  const heroContent = readFileSync(
    new URL("./hero/Hero.js", import.meta.url),
    "utf8"
  );
  assert.match(
    heroContent,
    /alt="Busana jahitan Galeriz\.ka, gamis dan batik buatan penjahit di Lombok Timur"/
  );
});

test("Portfolio cards contain dynamic descriptive Indonesian alt text", () => {
  const portfolioContent = readFileSync(
    new URL("./portfolio/Portfolio.js", import.meta.url),
    "utf8"
  );
  assert.match(
    portfolioContent,
    /alt=\{\`\$\{item\.title\}, \$\{\[\.\.\.item\.category\]\.sort\(\)\.join\(", "\)\}, jahitan Galeriz\.ka\`\}/
  );
  assert.doesNotMatch(portfolioContent, /<Image[^>]*alt=""/);
});
