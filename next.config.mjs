/** @type {import('next').NextConfig} */
const nextConfig = {
  // Keep development and production chunk graphs isolated. This prevents a
  // running dev server from reading files replaced by `next build`.
  distDir: process.env.NODE_ENV === "development" ? ".next-dev" : ".next",
};

export default nextConfig;
