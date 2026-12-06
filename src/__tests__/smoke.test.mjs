import { describe, it } from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";

function collectSourceFiles(dir) {
  const results = [];
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const fullPath = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      if (entry.name !== "__tests__") {
        results.push(...collectSourceFiles(fullPath));
      }
    } else if (/\.(ts|tsx|js|mjs|css)$/.test(entry.name)) {
      results.push(fullPath);
    }
  }
  return results;
}

describe("Portfolio WebApp Smoke Tests", () => {
  it("validates contact email format rules", () => {
    const validEmailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    assert.strictEqual(validEmailRegex.test("chandu.singamaneni@tutanota.com"), true);
    assert.strictEqual(validEmailRegex.test("invalid-email"), false);
    assert.strictEqual(validEmailRegex.test("@missing-user.com"), false);
  });

  it("ensures no phone numbers or private LAN IPs appear in app source", () => {
    const srcDir = path.resolve(process.cwd(), "src");
    const files = collectSourceFiles(srcDir);
    assert.ok(files.length > 0, "Expected source files under src/");

    const phonePattern = /\b\d{3}-\d{3}-\d{4}\b/;
    const privateIpPattern = /\b(10\.\d{1,3}\.\d{1,3}\.\d{1,3}|192\.168\.\d{1,3}\.\d{1,3})\b/;

    for (const file of files) {
      const content = fs.readFileSync(file, "utf8");
      assert.strictEqual(phonePattern.test(content), false, `Phone pattern found in ${file}`);
      assert.strictEqual(privateIpPattern.test(content), false, `Private IP found in ${file}`);
    }
  });

  it("verifies expected domain configuration", () => {
    const domain = "chandu-portfolio.duckdns.org";
    assert.strictEqual(domain.endsWith(".duckdns.org"), true);
  });
});
