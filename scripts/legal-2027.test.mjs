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
  for (const path of ["src/components/landing/Footer.tsx","src/components/CollectionPrivacyNotice.tsx"]) assert.ok(read(path).includes("/yasal/2027.html"), path);
  assert.match(read("docs/legal-2027-release-gates.md"), /yayın onayı|teknik kabul/);
});

test("collection notices and private-by-default project creation", () => {
  const pages = {
    'src/pages/Auth.tsx': 'account',
    'src/pages/ProjectCreate.tsx': 'project',
    'src/pages/MyProfile.tsx': 'profile',
    'src/pages/OpenCallCreate.tsx': 'openCall',
    'src/pages/OpenCallDetail.tsx': 'application',
    'src/pages/ProjectDashboard.tsx': 'checkin',
    'src/components/ReportDialog.tsx': 'report',
  };
  for (const [file, key] of Object.entries(pages)) assert.ok(read(file).includes('context="' + key + '"'));
  assert.ok(read('src/pages/ProjectCreate.tsx').includes("useState<ProjectVisibility>('private')"));
});
test("optional digest uses hard-off release gate and no profile-save opt-in", () => {
  const digest = read('supabase/functions/send-weekly-digest/index.ts');
  assert.match(digest, /WEEKLY_DIGEST_RELEASE_APPROVED = false/);
  assert.ok(digest.includes("projects!inner(visibility)"));
  assert.ok(digest.includes(".eq('projects.visibility', 'public')"));
  assert.ok(digest.indexOf('if (!WEEKLY_DIGEST_RELEASE_APPROVED)') < digest.indexOf('const supabase = createClient'));
  const profile = read('src/pages/MyProfile.tsx');
  assert.match(profile, /\[weeklyDigest, setWeeklyDigest\] = useState\(false\)/);
  const save = profile.slice(profile.indexOf('const handleSave'), profile.indexOf('const handleDigestOptOut'));
  assert.doesNotMatch(save, /email_preferences|weekly_digest/);
  assert.match(profile, /weekly_digest: false/);
});
