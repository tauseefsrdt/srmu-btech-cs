/** @type {import('next').NextConfig} */
const nextConfig = {
  basePath: "/engineering",
  skipTrailingSlashRedirect: true,
  reactStrictMode: true,
  poweredByHeader: false,
  async redirects() {
    return [
      {
        source: "/",
        destination: "/engineering/",
        basePath: false,
        permanent: false,
      },

      {
        source: "/thank_you",
        destination: "/thank-you",
        permanent: false,
      },
    ];
  },
};

export default nextConfig;
