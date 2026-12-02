// Static export. On GitHub Pages the site lives under /<repo>, set via NEXT_PUBLIC_BASE_PATH.
const base = process.env.NEXT_PUBLIC_BASE_PATH || '';

export default {
  output: 'export',
  basePath: base,
  assetPrefix: base || undefined,
  trailingSlash: true,
  images: { unoptimized: true },
};
