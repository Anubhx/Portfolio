import fs from "node:fs";
import path from "node:path";

const SITE_URL = "https://anubhx.runs-on.dev";
const DIST_DIR = path.resolve(import.meta.dirname, "../dist");
const CASE_STUDIES_DIR = path.resolve(import.meta.dirname, "../src/data/caseStudies");

function stripMarks(str) {
  return String(str).replace(/\*([^*]+)\*|\[([^\]]+)\]/g, "$1$2");
}

function escapeHtml(str) {
  return String(str)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function extractField(src, key) {
  const m = src.match(new RegExp(`${key}:\\s*["'\`]([^"'\`]+)["'\`]`));
  return m ? m[1] : "";
}

function extractCoverSrc(src) {
  const block = src.match(/coverImage:\s*\{[\s\S]*?\}/);
  if (!block) return "/favicon.svg";
  const m = block[0].match(/src:\s*["'`]([^"'`]+)["'`]/);
  return m ? m[1] : "/favicon.svg";
}

const baseHtmlPath = path.join(DIST_DIR, "index.html");
if (!fs.existsSync(baseHtmlPath)) {
  console.error("dist/index.html not found; run vite build first.");
  process.exit(1);
}
const baseHtml = fs.readFileSync(baseHtmlPath, "utf8");

const files = fs
  .readdirSync(CASE_STUDIES_DIR)
  .filter((f) => f.endsWith(".ts") && f !== "index.ts");

const slugs = [];

for (const file of files) {
  const raw = fs.readFileSync(path.join(CASE_STUDIES_DIR, file), "utf8");
  const slug = extractField(raw, "slug");
  const title = stripMarks(extractField(raw, "title"));
  const tagline = stripMarks(extractField(raw, "tagline"));
  const year = extractField(raw, "year");
  const role = extractField(raw, "role");
  const industry = extractField(raw, "industry");
  const coverSrc = extractCoverSrc(raw);

  if (!slug || !title) continue;
  slugs.push(slug);

  const pageTitle = `${title} · Case Study · Anubhav Raj`;
  const canonicalUrl = `${SITE_URL}/work/${slug}`;
  const ogImage = coverSrc.startsWith("http") ? coverSrc : `${SITE_URL}${coverSrc}`;

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "CreativeWork",
    name: title,
    description: tagline,
    url: canonicalUrl,
    image: ogImage,
    dateCreated: year || undefined,
    genre: industry || undefined,
    author: {
      "@type": "Person",
      name: "Anubhav Raj",
      url: SITE_URL,
      jobTitle: role || "Product Designer & Design Engineer",
    },
  };

  const seoTags = `
    <meta name="description" content="${escapeHtml(tagline)}" />
    <link rel="canonical" href="${escapeHtml(canonicalUrl)}" />
    <meta property="og:type" content="article" />
    <meta property="og:title" content="${escapeHtml(pageTitle)}" />
    <meta property="og:description" content="${escapeHtml(tagline)}" />
    <meta property="og:url" content="${escapeHtml(canonicalUrl)}" />
    <meta property="og:image" content="${escapeHtml(ogImage)}" />
    <meta name="twitter:card" content="summary_large_image" />
    <meta name="twitter:title" content="${escapeHtml(pageTitle)}" />
    <meta name="twitter:description" content="${escapeHtml(tagline)}" />
    <meta name="twitter:image" content="${escapeHtml(ogImage)}" />
    <script type="application/ld+json">${JSON.stringify(jsonLd)}</script>`;

  const html = baseHtml
    .replace(/<title>[\s\S]*?<\/title>/, `<title>${escapeHtml(pageTitle)}</title>${seoTags}`);

  const outDir = path.join(DIST_DIR, "work", slug);
  fs.mkdirSync(outDir, { recursive: true });
  fs.writeFileSync(path.join(outDir, "index.html"), html, "utf8");
  console.log(`Prerendered SEO HTML: dist/work/${slug}/index.html`);
}

// Generate sitemap.xml
const today = new Date().toISOString().slice(0, 10);
const urls = [
  `${SITE_URL}/`,
  ...slugs.map((s) => `${SITE_URL}/work/${s}`),
];
const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls
  .map(
    (u) => `  <url>
    <loc>${escapeHtml(u)}</loc>
    <lastmod>${today}</lastmod>
  </url>`
  )
  .join("\n")}
</urlset>
`;
fs.writeFileSync(path.join(DIST_DIR, "sitemap.xml"), sitemap, "utf8");
console.log(`Generated sitemap.xml with ${urls.length} URLs.`);
