// Cloudflare Worker for barbershop.wtf static Vite build + vercel.json headers
const PATH_HEADERS = {
  "/sitemap.xml": {
    "Content-Type": "application/xml; charset=utf-8",
    "Cache-Control": "public, max-age=3600",
  },
  "/robots.txt": {
    "Content-Type": "text/plain; charset=utf-8",
    "Cache-Control": "public, max-age=3600",
  },
  "/llms.txt": {
    "Content-Type": "text/plain; charset=utf-8",
    "Cache-Control": "public, max-age=3600",
  },
  "/share.jpg": {
    "Content-Type": "image/jpeg",
    "Cache-Control": "public, max-age=86400, stale-while-revalidate=604800",
  },
  "/share-2x.jpg": {
    "Content-Type": "image/jpeg",
    "Cache-Control": "public, max-age=86400, stale-while-revalidate=604800",
  },
  "/og.jpg": {
    "Content-Type": "image/jpeg",
    "Cache-Control": "public, max-age=86400, stale-while-revalidate=604800",
  },
  "/og-card.jpg": {
    "Content-Type": "image/jpeg",
    "Cache-Control": "public, max-age=86400, stale-while-revalidate=604800",
  },
};

export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    if (url.hostname === "www.barbershop.wtf") {
      return Response.redirect("https://barbershop.wtf" + url.pathname + url.search, 308);
    }

    const response = await env.ASSETS.fetch(request);
    const headers = new Headers(response.headers);
    headers.set("X-Content-Type-Options", "nosniff");
    headers.set("Referrer-Policy", "strict-origin-when-cross-origin");
    headers.set("Permissions-Policy", "camera=(), microphone=(), geolocation=()");

    const extra = PATH_HEADERS[url.pathname];
    if (extra) {
      for (const [k, v] of Object.entries(extra)) {
        headers.set(k, v);
      }
    }

    return new Response(response.body, {
      status: response.status,
      statusText: response.statusText,
      headers,
    });
  },
};
