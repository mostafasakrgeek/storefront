import type { MetadataRoute } from 'next';

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: 'Storefront Showroom',
    short_name: 'Storefront',
    description: 'Storefront shopping experience',
    start_url: '/',
    display: 'standalone',
    background_color: '#ffffff',
    theme_color: '#0f172a',
    orientation: 'portrait',
    icons: [
      {
        src: '/images/Logo.svg',
        sizes: 'any',
        type: 'image/svg+xml',
      },
      {
        src: '/images/Logo.svg',
        sizes: 'any',
        type: 'image/svg+xml',
        purpose: 'maskable',
      },
    ],
  };
}
