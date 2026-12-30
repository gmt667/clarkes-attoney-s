import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));

/** @type {import('next').NextConfig} */
const nextConfig = {
  // The site is hosted as plain files on cPanel: `npm run build` writes them to out/.
  output: "export",
  trailingSlash: true,
  allowedDevOrigins: ["192.168.100.207", "localhost", "127.0.0.1"],
  outputFileTracingRoot: __dirname,
  turbopack: {
    root: __dirname,
  },
  images: {
    unoptimized: true,
    remotePatterns: [
      { protocol: "https", hostname: "hrdcmalawi.org" },
      { protocol: "https", hostname: "upload.wikimedia.org" },
      { protocol: "https", hostname: "chrrmw.org" },
      { protocol: "https", hostname: "pbs.twimg.com" },
      { protocol: "https", hostname: "cdn.sanity.io" },
    ],
  },
  webpack(config) {
    config.resolve.alias = {
      ...(config.resolve.alias ?? {}),
      react$: path.resolve(__dirname, "react-shim.js"),
    };
    return config;
  },
};

export default nextConfig;
