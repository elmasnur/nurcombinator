import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
const read = path => readFileSync(new URL("../" + path, import.meta.url), "utf8");
test("2027 draft identifies operator, effective-date gate, rights and distinct notices", () => {
  const html = read("public/yasal/2027.html");
  for (const token of ["2027.01", "2027-01-01", "Onay taslağı", "Lütfullah Uğurer", "8860387210", "info@hunnesai.com", "KVKK m. 9", "KVKK m. 11", "30 günde", "açık rıza", "6502", 'id="aydinlatma"', 'id="cerez"', 'id="kullanim"']) assert.ok(html.includes(token), token);
  assert.doesNotMatch(html, /<script\b|<iframe\b|src\s*=\s*["']https?:/i);
  for (const lang of ["en"]) assert.ok(html.includes('id="' + lang + '" lang="' + lang + '"'));
});
test("the notice is discoverable from the existing interface", () => {
  for (const path of ["src/components/landing/Footer.tsx","src/pages/Auth.tsx"]) assert.ok(read(path).includes("/yasal/2027.html"), path);
  assert.match(read("docs/legal-2027-release-gates.md"), /yayın onayı|teknik kabul/);
});

