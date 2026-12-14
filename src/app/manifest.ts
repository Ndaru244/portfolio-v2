import { MetadataRoute } from 'next';

export const dynamic = "force-static";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: 'Ndaru Langgeng Santosa Portfolio',
    short_name: 'Ndaru Porto',
    description: 'Portfolio of Ndaru Langgeng Santosa, UI/UX Designer & Software Engineer',
    start_url: '/',
    display: 'standalone',
    background_color: '#05070a',
    theme_color: '#1f2b4d',
    icons: [
      {
        src: '/icon-192.png',
        sizes: '192x192',
        type: 'image/png',
      },
      {
        src: '/icon-512.png',
        sizes: '512x512',
        type: 'image/png',
      },
      {
        src: '/icon.svg',
        sizes: 'any',
        type: 'image/svg+xml',
      },
    ],
  };
}
