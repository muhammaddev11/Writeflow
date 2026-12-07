const paths = [
  "/", "/tools", "/tools/ai-rewriter", "/tools/natural-tone",
  "/tools/grammar-checker", "/tools/paraphraser",
  "/about", "/contact", "/faq", "/privacy", "/terms", "/disclaimer",
  "/blog/",
  "/blog/how-to-rewrite-ai-generated-text",
  "/blog/paraphrase-text-without-changing-meaning",
  "/blog/how-to-use-a-grammar-checker-effectively",
  "/blog/how-to-preserve-facts-when-editing-with-ai",
  "/blog/ai-writing-assistant-workflow-for-bloggers"
];

function getOrigin(req) {
  const configured = process.env.SITE_URL;
  if (configured) {
    try { const u = new URL(configured); return u.protocol === "https:" ? u.origin : null; } catch { return null; }
  }
  const host = String(req.headers.host || "").toLowerCase();
  if (!/^[a-z0-9.-]+\.vercel\.app$/.test(host)) return null;
  return "https://" + host;
}

export default function handler(req, res) {
  if (req.method !== "GET" && req.method !== "HEAD") {
    res.setHeader("Allow", "GET, HEAD");
    return res.status(405).end();
  }
  const origin = getOrigin(req);
  if (!origin) return res.status(400).send("Set SITE_URL to your public canonical origin.");
  const xml = '<?xml version="1.0" encoding="UTF-8"?>\n' +
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">' +
    paths.map(path => '<url><loc>' + origin + path + '</loc></url>').join("") +
    '</urlset>';
  res.setHeader("Content-Type", "application/xml; charset=utf-8");
  res.setHeader("Cache-Control", "public, s-maxage=3600, stale-while-revalidate=86400");
  return req.method === "HEAD" ? res.status(200).end() : res.status(200).send(xml);
}
