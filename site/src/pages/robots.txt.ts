import { seo } from "../data/site";
export function GET() {
  return new Response(
    seo.indexed
      ? "User-agent: *\nAllow: /\nSitemap: " + seo.origin + "/sitemap.xml\n"
      : "User-agent: *\nDisallow: /\n",
    { headers: { "Content-Type": "text/plain" } },
  );
}
