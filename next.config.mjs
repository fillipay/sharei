import { fileURLToPath } from "url";
import { dirname } from "path";

const __dirname = dirname(fileURLToPath(import.meta.url));

/** @type {import('next').NextConfig} */
const nextConfig = {
  // Pin the workspace root so stray parent lockfiles don't confuse file tracing.
  outputFileTracingRoot: __dirname,
};

export default nextConfig;
