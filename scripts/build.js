const fs = require("node:fs");
const path = require("node:path");
const { homepage, residential, legal, guide } = require("../src/render");
const data = require("../src/site-data");
const root = path.resolve(__dirname, "..");
const output = path.join(root, "public");
if (path.dirname(output) !== root || path.basename(output) !== "public")
  throw new Error("Unsafe output path");
// Only the verified project public/ build output is replaced.
fs.rmSync(output, { recursive: true, force: true });
fs.mkdirSync(output, { recursive: true });
for (const item of [
  "assets",
  "site.webmanifest",
  "favicon.ico",
  "favicon-16x16.png",
  "favicon-32x32.png",
  "apple-touch-icon.png",
  "android-chrome-192x192.png",
  "android-chrome-512x512.png",
]) {
  fs.cpSync(path.join(root, item), path.join(output, item), {
    recursive: true,
  });
}
fs.mkdirSync(path.join(output, "assets/vendor"), { recursive: true });
for (const name of ["gsap.min.js", "ScrollTrigger.min.js"]) {
  fs.copyFileSync(
    path.join(root, "node_modules/gsap/dist", name),
    path.join(output, "assets/vendor", name),
  );
}
// Protect the owner-provided video from accidental replacement or transcoding.
const flowOutput = path.join(output, "assets/hero-flow.mp4");
const flowHash = require("node:crypto")
  .createHash("sha256")
  .update(fs.readFileSync(flowOutput))
  .digest("hex");
if (
  flowHash !==
  "075e7609430d060e9110a593ba684f79bb37f95905ded73489287ad21fd8624e"
)
  throw new Error("Flow source video integrity check failed");
const pages = {
  "/": homepage(),
  "/residential/": residential(),
  "/privacy/": legal("privacy"),
  "/terms/": legal("terms"),
  "/choose-solar-installer-chennai/": guide(),
};
for (const [route, html] of Object.entries(pages)) {
  const directory = path.join(output, route);
  fs.mkdirSync(directory, { recursive: true });
  fs.writeFileSync(path.join(directory, "index.html"), html);
}
fs.writeFileSync(path.join(root, "index.html"), pages["/"]);
fs.writeFileSync(
  path.join(output, "assets/client-config.js"),
  `window.VISHAN_CONFIG = ${JSON.stringify({ contact: data.contact, events: data.events, propertyOptions: data.propertyOptions, billRanges: data.billRanges })};\n`,
);
const sitemap = `<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${Object.keys(
  pages,
)
  .map(
    (route) =>
      `<url><loc>${data.contact.origin}${route}</loc><lastmod>${new Date().toISOString().slice(0, 10)}</lastmod></url>`,
  )
  .join("")}</urlset>`;
const robots = `User-agent: *\nAllow: /\nSitemap: ${data.contact.origin}/sitemap.xml\n`;
for (const [name, contents] of [
  ["sitemap.xml", sitemap],
  ["robots.txt", robots],
]) {
  fs.writeFileSync(path.join(root, name), contents);
  fs.writeFileSync(path.join(output, name), contents);
}
require("node:child_process").execFileSync(
  process.execPath,
  ["--check", path.join(root, "api/leads.js")],
  { stdio: "inherit" },
);
require("node:child_process").execFileSync(
  process.execPath,
  ["--check", path.join(root, "assets/site.js")],
  { stdio: "inherit" },
);
console.log(
  "Built five static routes in public/; server and client syntax checks passed.",
);
