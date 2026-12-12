import path from "path";
import { fileURLToPath } from "url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));

/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  // tell Next.js that THIS folder is the project root
  turbopack: { root: __dirname },

  // --- Cloudflare: build the site as plain static files into the "out" folder
  output: "export",
  images: { unoptimized: true },
};

export default nextConfig;