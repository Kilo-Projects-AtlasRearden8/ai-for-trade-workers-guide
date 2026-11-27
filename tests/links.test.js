import assert from "node:assert";
import { readFileSync } from "node:fs";
import { join, resolve } from "node:path";

const SITE_DIR = resolve("site");

function internalUrls(html) {
  const urls = [];
  const attrRegex = /(?:href|src)="([^"]+)"/gi;
  let match;
  while ((match = attrRegex.exec(html)) !== null) {
    const url = match[1];
    if (url.startsWith("http://") || url.startsWith("https://")) continue;
    if (url.startsWith("mailto:") || url.startsWith("tel:")) continue;
    if (url.startsWith("#")) continue;
    urls.push(url);
  }
  return urls;
}

function listHtmlFiles() {
  const files = [];
  for (const name of ["index.html", "estimates.html", "codes.html", "messages.html", "worksheet.html"]) {
    files.push(join(SITE_DIR, name));
  }
  return files;
}

export default function testSuite(t) {
  t.test("every site HTML file exists", (t) => {
    for (const file of listHtmlFiles()) {
      t.test(file, () => {
        assert.doesNotThrow(() => readFileSync(file, "utf8"));
      });
    }
  });

  t.test("every internal link resolves to an existing file", (t) => {
    for (const file of listHtmlFiles()) {
      t.test(file, () => {
        const html = readFileSync(file, "utf8");
        const base = resolve(SITE_DIR);
        for (const url of internalUrls(html)) {
          const target = resolve(base, url);
          assert.ok(
            target.startsWith(base + "/") || target === base,
            `link escapes site directory: ${url}`
          );
          assert.doesNotThrow(() => readFileSync(target, "utf8"), `broken link: ${url}`);
        }
      });
    }
  });

  t.test("style.css is linked and exists", () => {
    const html = readFileSync(join(SITE_DIR, "index.html"), "utf8");
    assert.ok(html.includes('href="style.css"'), "index.html links to style.css");
    assert.doesNotThrow(() => readFileSync(join(SITE_DIR, "style.css"), "utf8"));
  });
}
