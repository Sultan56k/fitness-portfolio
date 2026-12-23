import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  reactStrictMode: true,
  // Drops the `X-Powered-By: Next.js` header: a few bytes per response, and
  // no reason to advertise the stack.
  poweredByHeader: false,
  images: {
    // AVIF first, WebP as the fallback. AVIF is typically 20–30% smaller than
    // WebP at the same visual quality, which matters most for the trainer
    // portrait and the full-width blog hero images on mobile connections.
    formats: ["image/avif", "image/webp"],
    // Optimised variants are cached by the image optimiser for a month rather
    // than the 60s default, so repeat visitors and the CDN aren't re-encoding
    // the same photos over and over. Changing an image means a new filename.
    minimumCacheTTL: 60 * 60 * 24 * 30,
  },
  async headers() {
    return [
      {
        // Brand marks and blog photos under /public are served with
        // `max-age=0` by default, so every page view revalidates them. They
        // change only with a deploy and a new filename, so cache for a week.
        source: "/:dir(images|brand)/:path*",
        headers: [
          {
            key: "Cache-Control",
            value: "public, max-age=604800, stale-while-revalidate=86400",
          },
        ],
      },
    ];
  },
};

export default nextConfig;
