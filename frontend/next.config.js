
/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  compress: true,
  poweredByHeader: false,

  // Generate standalone output for Docker deployment (Linux containers)
  ...(process.platform !== "win32" || process.env.DOCKER_BUILD ? { output: "standalone" } : {}),

  compiler: {
    removeConsole:
      process.env.NODE_ENV === "production"
        ? { exclude: ["error"] }
        : false,
  },

  async headers() {
    return [
      {
        source: "/(.*)",
        headers: [
          {
            key: "Strict-Transport-Security",
            value: "max-age=63072000; includeSubDomains; preload",
          },
          {
            key: "X-Content-Type-Options",
            value: "nosniff",
          },
          {
            key: "X-Frame-Options",
            value: "DENY",
          },
          {
            key: "Referrer-Policy",
            value: "strict-origin-when-cross-origin",
          },
          {
            key: "Permissions-Policy",
            value: "camera=(), microphone=(), geolocation=(), browsing-topics=()",
          },
          {
            key: "Cross-Origin-Opener-Policy",
            value: "same-origin",
          },
          {
            key: "Cross-Origin-Resource-Policy",
            value: "same-origin",
          },
          {
            key: "Content-Security-Policy",
            value: [
              "default-src 'self';",
              process.env.NODE_ENV === "production"
                ? "script-src 'self' 'unsafe-inline';"
                : "script-src 'self' 'unsafe-eval' 'unsafe-inline';",
              "style-src 'self' 'unsafe-inline' https://fonts.googleapis.com https://api.fontshare.com;",
              "font-src 'self' https://fonts.gstatic.com https://cdn.fontshare.com https://api.fontshare.com data:;",
              "img-src 'self' data: blob: https:;",
              "connect-src 'self' https:;",
              "frame-ancestors 'none';",
              "object-src 'none';",
              "base-uri 'self';",
              "form-action 'self';",
            ].join(" "),
          },
          {
            key: "X-XSS-Protection",
            value: "0",
          },
        ],
      },
    ];
  },

  async rewrites() {
    const backendInternalUrl =
      process.env.BACKEND_INTERNAL_URL ||
      process.env.INTERNAL_API_URL ||
      (process.env.NODE_ENV === "production"
        ? "http://portfolio-backend:5000"
        : "http://localhost:5000");

    const sanitizedUrl = backendInternalUrl
      .replace(/\/+$/, "")
      .replace(/\/api$/, "");

    return [
      {
        source: "/api/:path*",
        destination: `${sanitizedUrl}/api/:path*`,
      },
    ];
  },

  async redirects() {
    return [
      {
        source: "/blog",
        destination: "/blogs",
        permanent: true,
      },
      {
        source: "/blog/:slug",
        destination: "/blogs/:slug",
        permanent: true,
      },
      {
        source: "/resume.pdf",
        destination: "/api/resume/download?variant=appsec",
        permanent: false,
      },
      {
        source: "/CV.pdf",
        destination: "/api/resume/download?variant=appsec",
        permanent: false,
      },
    ];
  },
};

module.exports = nextConfig;
