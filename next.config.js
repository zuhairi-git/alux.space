const { finishExportAfterBuild } = require('./scripts/finish-export');

// Resized pictures, page language, font preloads and SEO files: part of every build.
finishExportAfterBuild();

/** @type {import('next').NextConfig} */

const nextConfig = {
  output: 'export',
  images: {
    // Resized copies are written after the build by scripts/optimize-images.js.
    loader: 'custom',
    loaderFile: './src/image-loader.ts',
    imageSizes: [96, 192, 384],
    deviceSizes: [640, 828, 1200, 1920],
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'images.unsplash.com'
      },
      {
        protocol: 'https',
        hostname: 'plus.unsplash.com'
      }
    ],
  },
  turbopack: {
    resolveAlias: {
      // On Windows, Next 15.3 hands Turbopack loaderFile with a backslash in it,
      // which does not resolve, so `next dev` falls back to the default loader.
      'next/dist/shared/lib/image-loader': './src/image-loader.ts',
      'next/dist/esm/shared/lib/image-loader': './src/image-loader.ts',
    },
  },
  env: {
    NEXT_PUBLIC_BASE_URL: process.env.NEXT_PUBLIC_BASE_URL || 'https://alux.space',
    NEXT_PUBLIC_UNSPLASH_ACCESS_KEY: process.env.NEXT_PUBLIC_UNSPLASH_ACCESS_KEY,
  },
  trailingSlash: true,
  // Enable TypeScript type checking during build
  typescript: {
    ignoreBuildErrors: false,
  },
  // Enable ESLint checking during build
  eslint: {
    ignoreDuringBuilds: false,
  },
  webpack: (config, { isServer, webpack }) => {
    if (!isServer) {
      // pptxgenjs, loaded when a deck is exported, reaches for node:fs and
      // node:https in branches that never run in a browser.
      config.plugins.push(
        new webpack.NormalModuleReplacementPlugin(/^node:(fs|https)$/, (resource) => {
          resource.request = resource.request.slice('node:'.length);
        })
      );
      config.resolve.fallback = { ...config.resolve.fallback, fs: false, https: false };
    }
    return config;
  },
};

module.exports = nextConfig;
