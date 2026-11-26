/** @type {import('next').NextConfig} */
const nextConfig = {
  basePath: "/btech-cs",
  skipTrailingSlashRedirect: true,
  reactStrictMode: true,
  poweredByHeader: false,
  async redirects() {
    return [
      {
        source: "/",
        destination: "/btech-cs",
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
