import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import test from "node:test";

const layout = readFileSync(new URL("./layout.js", import.meta.url), "utf8");
const styles = readFileSync(new URL("./globals.css", import.meta.url), "utf8");

test("theme font tokens use the font variables loaded by Next.js", () => {
  const loadedFonts = [...layout.matchAll(/variable:\s*"--font-([\w-]+)"/g)].map(
    ([, name]) => name
  );
  const themeFonts = [
    ...styles.matchAll(/--font-(?:heading|body):\s*var\(--font-([\w-]+)\)/g),
  ].map(([, name]) => name);
  const usedFonts = [...styles.matchAll(/font-family:\s*var\(--font-([\w-]+)\)/g)].map(
    ([, name]) => name
  );

  assert.equal(loadedFonts.length, 2);
  assert.deepEqual(new Set(themeFonts), new Set(loadedFonts));
  assert.deepEqual(new Set(usedFonts), new Set(loadedFonts));
});
