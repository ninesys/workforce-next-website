/** @type {import('next').NextConfig} */
const nextConfig = {
  // Static export for S3 + CloudFront. Redirects and headers live in infra/.
  output: "export",
  trailingSlash: true,
  images: { unoptimized: true },
};

export default nextConfig;
