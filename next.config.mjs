import { createMDX } from 'fumadocs-mdx/next';

const withMDX = createMDX();

// Dummy benchmark figures are only for local design work, never production builds.
const benchmarkData =
  process.env.NEXT_PUBLIC_BENCH_PREVIEW === '1' && process.env.NODE_ENV !== 'production'
    ? './lib/benchmarks/preview.json'
    : './lib/benchmarks/results.json';

/** @type {import('next').NextConfig} */
const config = {
  output: 'export',
  reactStrictMode: true,
  turbopack: { resolveAlias: { '@benchmark-data': benchmarkData } },
};

export default withMDX(config);
