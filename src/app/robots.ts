import type { MetadataRoute } from 'next';

const DISALLOWED_PATHS = [
  '/admin',
  '/admin/*',
  '/dashboard',
  '/dashboard/*',
  '/worker',
  '/worker/*',
  '/api/*',
];

export default function robots(): MetadataRoute.Robots {
  const siteUrl =
    process.env.NEXT_PUBLIC_SITE_URL || 'https://www.rizexdigital.com';

  return {
    rules: [
      {
        userAgent: '*',
        allow: '/',
        disallow: DISALLOWED_PATHS,
      },
      // Generative Engine Optimization (GEO): explicitly welcome AI search & answer engines
      {
        userAgent: [
          'GPTBot',
          'OAI-SearchBot',
          'ChatGPT-User',
          'PerplexityBot',
          'ClaudeBot',
          'Google-Extended',
          'Applebot-Extended',
        ],
        allow: ['/', '/llms.txt'],
        disallow: DISALLOWED_PATHS,
      },
    ],
    sitemap: `${siteUrl}/sitemap.xml`,
    host: siteUrl,
  };
}
