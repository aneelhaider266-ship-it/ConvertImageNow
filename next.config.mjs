/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  poweredByHeader: false,
  async headers() {
    return [
      {
        source: "/:path*",
        headers: [
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "X-Frame-Options", value: "SAMEORIGIN" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          { key: "X-DNS-Prefetch-Control", value: "on" },
          { key: "Strict-Transport-Security", value: "max-age=63072000; includeSubDomains" },
          { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" },
          {
            key: "Content-Security-Policy",
            value: [
              "default-src 'self'",
              // Next.js inline bootstrap + GA4 + AdSense/CMP scripts.
              // 'unsafe-eval' is required by Google ad serving code.
              "script-src 'self' 'unsafe-inline' 'unsafe-eval' https://www.googletagmanager.com https://pagead2.googlesyndication.com https://*.googlesyndication.com https://*.googleadservices.com https://*.doubleclick.net https://adservice.google.com https://www.google.com https://fundingchoicesmessages.google.com",
              "style-src 'self' 'unsafe-inline'",
              // blob:/data: cover local image previews and downloads.
              "img-src 'self' data: blob: https:",
              "font-src 'self' data:",
              "connect-src 'self' https://www.google-analytics.com https://*.google-analytics.com https://*.analytics.google.com https://www.googletagmanager.com https://pagead2.googlesyndication.com https://*.googlesyndication.com https://*.doubleclick.net https://fundingchoicesmessages.google.com",
              "frame-src https://*.googlesyndication.com https://*.doubleclick.net https://www.google.com https://fundingchoicesmessages.google.com",
              "media-src 'self' blob: data:",
              "worker-src 'self' blob:",
              "object-src 'none'",
              "base-uri 'self'",
              "form-action 'self' mailto:",
              "frame-ancestors 'self'",
            ].join("; "),
          },
        ],
      },
    ];
  },
  async rewrites() {
    return [
      {
        source: '/favicon.ico',
        destination: '/icon',
      },
    ];
  },
  async redirects() {
    return [
      // Enforce the declared non-www canonical host for every route.
      {
        source: '/:path*',
        has: [{ type: 'host', value: 'www.convertimagenow.com' }],
        destination: 'https://convertimagenow.com/:path*',
        permanent: true,
      },
      // HEIC decoding is not implemented; send the tool URL directly to the
      // complete guide in one permanent hop rather than presenting a broken tool.
      {
        source: '/heic-to-jpg',
        destination: '/blog/how-to-convert-heic-to-jpg',
        permanent: true,
      },
      // Consolidate overlapping HEIC guidance into the more complete device-specific guide.
      {
        source: '/blog/heic-to-jpg-guide',
        destination: '/blog/how-to-convert-heic-to-jpg',
        permanent: true,
      },
      // Consolidate legacy blog URLs with their current relevant destinations.
      {
        source: '/blog/convert-avif-to-jpg',
        destination: '/avif-to-jpg',
        permanent: true,
      },
      {
        source: '/blog/how-to-reduce-image-size',
        destination: '/blog/how-to-make-image-file-smaller',
        permanent: true,
      },
      // 1. Broken tools redirects
      {
        source: '/png-to-webp',
        destination: '/converter',
        permanent: true,
      },
      {
        source: '/webp-to-jpg',
        destination: '/converter',
        permanent: true,
      },
      {
        source: '/webp-to-png',
        destination: '/converter',
        permanent: true,
      },
      // 2. Retain the indexed legacy story URL and send visitors to the relevant About page.
      {
        source: '/blog/why-i-built-convertimagenow',
        destination: '/about',
        permanent: true,
      },
      {
        source: '/blog/avif-vs-webp',
        destination: '/blog/best-image-formats-compared',
        permanent: true,
      },
      // 3. Purane moved URLs
      {
        source: '/online-image-converter',
        destination: '/converter',
        permanent: true,
      },
      {
        source: '/batch-image-conversion',
        destination: '/tools',
        permanent: true,
      },
      {
        source: '/blog/batch-image-conversion',
        destination: '/blog/batch-convert-images',
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
