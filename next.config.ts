import type {NextConfig} from 'next';

const nextConfig: NextConfig = {
  reactStrictMode: true,
  trailingSlash: true,
  eslint: {
    ignoreDuringBuilds: true,
  },
  typescript: {
    ignoreBuildErrors: false,
  },
  // Allow access to remote image placeholder.
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'picsum.photos',
        port: '',
        pathname: '/**',
      },
      {
        protocol: 'https',
        hostname: 'images.unsplash.com',
        port: '',
        pathname: '/**',
      },
    ],
  },
  transpilePackages: ['motion'],
  async redirects() {
    return [
      {
        source: '/shop/new-aud/mixed-new-australian-dollar-prop-banknotes/',
        destination: '/shop/new-aud/australian-polymer-prop-money/',
        permanent: true,
      },
      {
        source: '/shop/new-aud/new-5-australian-dollar-prop-banknotes/',
        destination: '/shop/new-aud/5-dollar-prop-money-aud/',
        permanent: true,
      },
      {
        source: '/shop/new-aud/new-10-australian-dollar-prop-banknotes/',
        destination: '/shop/new-aud/10-dollar-prop-money-aud/',
        permanent: true,
      },
      {
        source: '/shop/new-aud/new-20-australian-dollar-prop-banknotes/',
        destination: '/shop/new-aud/20-dollar-prop-money-aud/',
        permanent: true,
      },
      {
        source: '/shop/new-aud/new-50-australian-dollar-prop-banknotes/',
        destination: '/shop/new-aud/50-dollar-prop-money-aud/',
        permanent: true,
      },
      {
        source: '/shop/new-aud/new-100-australian-dollar-prop-banknotes/',
        destination: '/shop/new-aud/100-dollar-prop-money-aud/',
        permanent: true,
      },
      {
        source: '/shop/old-aud/mixed-old-australian-dollar-prop-banknotes/',
        destination: '/shop/old-aud/realistic-aged-prop-money/',
        permanent: true,
      },
      {
        source: '/shop/old-aud/old-10-australian-dollar-prop-banknotes/',
        destination: '/shop/old-aud/old-10-dollar-aged-prop-money/',
        permanent: true,
      },
      {
        source: '/shop/old-aud/old-20-australian-dollar-prop-banknotes/',
        destination: '/shop/old-aud/old-20-dollar-aged-prop-money/',
        permanent: true,
      },
      {
        source: '/shop/old-aud/old-50-australian-dollar-prop-banknotes/',
        destination: '/shop/old-aud/old-50-dollar-aged-prop-money/',
        permanent: true,
      },
      {
        source: '/shop/old-aud/old-100-australian-dollar-prop-banknotes/',
        destination: '/shop/old-aud/old-100-dollar-old-money-props/',
        permanent: true,
      },
      {
        source: '/shop/bulk-aud/heist-briefcase-bundle-100k/',
        destination: '/shop/bulk-aud/1-million-dollars-prop-money/',
        permanent: true,
      },
      {
        source: '/shop/bulk-aud/music-video-half-brick-500-notes/',
        destination: '/shop/bulk-aud/half-million-prop-money-aud/',
        permanent: true,
      },
      {
        source: '/shop/accessories/limited-edition-collector-case/',
        destination: '/shop/accessories/prop-money-collector-case/',
        permanent: true,
      },
      {
        source: '/shop/accessories/prop-money-counter-display-only/',
        destination: '/shop/accessories/prop-money-counter-display/',
        permanent: true,
      },
      {
        source: '/shop/accessories/supreme-style-money-gun/',
        destination: '/shop/accessories/supreme-style-prop-money-gun/',
        permanent: true,
      },
      {
        source: '/shop/accessories/money-gun-device-refillable/',
        destination: '/shop/accessories/refillable-prop-money-gun/',
        permanent: true,
      },
      {
        source: '/shop/accessories/prop-money-display-case-acrylic/',
        destination: '/shop/accessories/prop-money-display-case/',
        permanent: true,
      },
      {
        source: '/shop/accessories/currency-bands-pack-50/',
        destination: '/shop/accessories/prop-money-currency-bands/',
        permanent: true,
      },
      {
        source: '/shop/accessories/money-counter-mixed-denomination-auto-bill-counter/',
        destination: '/shop/accessories/mixed-bill-money-counter/',
        permanent: true,
      },
      {
        source: '/shop/accessories/hotemax-portable-money-counter-usd-euros/',
        destination: '/shop/accessories/hotemax-money-counter/',
        permanent: true,
      },
      {
        source: '/shop/accessories/hotemax-multi-currency-money-counter-au-plug/',
        destination: '/shop/accessories/multi-currency-money-counter/',
        permanent: true,
      },
      {
        source: '/shop/accessories/ratiotec-digital-coin-note-money-counter-scales/',
        destination: '/shop/accessories/ratiotec-coin-note-counter/',
        permanent: true,
      },
      {
        source: '/shop/accessories/dual-cis-money-counter-14-currency/',
        destination: '/shop/accessories/dual-cis-money-counter/',
        permanent: true,
      },
      {
        source: '/shop/accessories/carla-home-money-counting-machine-uv/',
        destination: '/shop/accessories/carla-home-money-counting-machine/',
        permanent: true,
      },
    ];
  },
  webpack: (config, {dev}) => {
    // HMR is disabled in AI Studio via DISABLE_HMR env var.
    // Do not modify—file watching is disabled to prevent flickering during agent edits.
    if (dev && process.env.DISABLE_HMR === 'true') {
      config.watchOptions = {
        ignored: /.*/,
      };
    }
    return config;
  },
};

export default nextConfig;
