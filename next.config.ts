import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  cacheComponents: true,
  partialPrefetching: true,
  outputFileTracingIncludes: {
    '/*': ['./node_modules/@opentelemetry/api/**/*'],
  },
};

export default nextConfig;
