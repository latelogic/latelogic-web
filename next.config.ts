import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Images in /public are already sized and saved as WebP/PNG, so serve them
  // directly instead of routing every request through the Cloudflare Images
  // optimizer (no extra binding cost, no optimizer latency on the LCP image).
  images: { unoptimized: true },
  // Pages that use generateMetadata (app/tools/[slug]) otherwise stream their
  // <title> and meta description into the <body>. Treat every user agent as
  // "HTML limited" so metadata is always rendered inside <head>, where search
  // engines and link previews expect it.
  htmlLimitedBots: /.*/,
};

export default nextConfig;
