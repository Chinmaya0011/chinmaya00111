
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
    ];
  },
};

module.exports = nextConfig;
