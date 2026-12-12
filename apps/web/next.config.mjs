/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  // The workspace packages ship raw TypeScript on purpose: one build, one
  // source of truth, no dist to keep in sync.
  transpilePackages: ["@champions/core", "@champions/config"],
  poweredByHeader: false,
};
export default nextConfig;
