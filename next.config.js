/** @type {import('next').NextConfig} */
const nextConfig = {
  output: 'export',
  images: {
    // Static export has no image server, but both source CDNs resize on demand.
    // A custom loader beats `unoptimized: true` here: it keeps next/image's
    // srcset generation, so a 224px product card no longer downloads a 1000px
    // original. See lib/imageLoader.js.
    loader: 'custom',
    loaderFile: './lib/imageLoader.js',
    // Next's defaults emit 16 srcset candidates per image. With ~110 images on
    // the home page — doubled again by the marquee clones — that alone was
    // ~400 KB of the HTML. These cover every size the layout actually asks for:
    //   brand logo 144px · tile 168px · card 288px · offer 272px  (×2 DPR)
    //   collection banner 100vw, capped at 1920
    deviceSizes: [640, 828, 1200, 1920],
    imageSizes: [128, 256, 384],
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'nourpharmacies.com',
        pathname: '/cdn/shop/**',
      },
      {
        protocol: 'https',
        hostname: 'cdn.shopify.com',
        pathname: '/s/files/**',
      },
    ],
  },
};

module.exports = nextConfig;
