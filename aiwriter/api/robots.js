function getOrigin(req) {
  if (process.env.SITE_URL) {
    try { return new URL(process.env.SITE_URL).origin; } catch { return null; }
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
  const body = "User-agent: *\nAllow: /\nDisallow: /api/\n\nSitemap: " + origin + "/sitemap.xml\n";
  res.setHeader("Content-Type", "text/plain; charset=utf-8");
  res.setHeader("Cache-Control", "public, s-maxage=3600, stale-while-revalidate=86400");
  return req.method === "HEAD" ? res.status(200).end() : res.status(200).send(body);
}
