import type { MetadataRoute } from "next";

// Every deployment of the catalog sits behind basic auth (see `src/proxy.ts`),
// so nothing is open to crawlers yet. Serving a real robots.txt also keeps
// `/robots.txt` from being caught by the `[lang]` route as a language.
export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: "*", disallow: "/" },
  };
}
